
fetch("https://hireflow-recruiter-dashboard.onrender.com/api/applications")
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to load application data.");
        }

        return response.json();
    })
    .then(data => {

        // Loading Message
        const loadingMessage = document.getElementById("loading-message");
        loadingMessage.style.display = "none";

        // Pagination Variables
        const recordsPerPage = 5;
        let currentPage = 1;
        let currentApplications = data;

        // HTML Elements
        const tableBody = document.getElementById("applications-table-body");
        const noResults = document.getElementById("no-results");

        const prevButton = document.getElementById("prev-btn");
        const nextButton = document.getElementById("next-btn");
        const pageInfo = document.getElementById("page-info");

        const searchInput = document.getElementById("search-input");
        const statusFilter = document.getElementById("status-filter");
        const sortFilter = document.getElementById("sort-filter");

        // Review Modal Elements
        const reviewModal = document.getElementById("review-modal");
        const closeReviewModal = document.getElementById("close-review-modal");

        const newStatus = document.getElementById("new-status");
        const updateStatusBtn = document.getElementById("update-status-btn");

        let selectedApplicationId = null;

        // Status Feedback Popup Elements
        const statusFeedback = document.getElementById("status-feedback");
        const feedbackTitle = document.getElementById("feedback-title");
        const feedbackMessage = document.getElementById("feedback-message");
        const feedbackIcon = document.getElementById("feedback-icon");
        const feedbackClose = document.getElementById("feedback-close");

        // Update Dashboard Counts
        function updateDashboardCounts() {

            document.getElementById("total-applications").textContent =
                data.length;

            document.getElementById("pending-applications").textContent =
                data.filter(application => application.status === "pending").length;

            document.getElementById("open-applications").textContent =
                data.filter(application => application.status === "open").length;

            document.getElementById("closed-applications").textContent =
                data.filter(application => application.status === "closed").length;
        }

        // Show Custom Feedback Popup
        function showFeedback(title, message, isSuccess) {

            feedbackTitle.textContent = title;
            feedbackMessage.textContent = message;

            feedbackIcon.textContent = isSuccess ? "✓" : "!";

            feedbackIcon.className = isSuccess
                ? "feedback-icon"
                : "feedback-icon error";

            statusFeedback.style.display = "flex";
        }

        // Close Feedback Popup
        feedbackClose.addEventListener("click", () => {
            statusFeedback.style.display = "none";
        });

        // Close Feedback Popup on Outside Click
        statusFeedback.addEventListener("click", event => {

            if (event.target === statusFeedback) {
                statusFeedback.style.display = "none";
            }
        });

        // Display Applications Function
        function displayApplications(applications) {

            tableBody.innerHTML = "";

            const totalPages = Math.ceil(applications.length / recordsPerPage);

            // Handle Empty Results
            if (applications.length === 0) {

                noResults.style.display = "block";
                pageInfo.textContent = "Page 0 of 0";

                prevButton.disabled = true;
                nextButton.disabled = true;

                return;
            }

            noResults.style.display = "none";

            // Calculate Records for Current Page
            const startIndex = (currentPage - 1) * recordsPerPage;
            const endIndex = startIndex + recordsPerPage;

            const paginatedApplications = applications.slice(startIndex, endIndex);

            // Update Page Information
            pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;

            prevButton.disabled = currentPage === 1;
            nextButton.disabled = currentPage === totalPages;

            // Display Current Page Records
            paginatedApplications.forEach(application => {

                const row = document.createElement("tr");

                // Application ID
                const applicationId = document.createElement("td");
                applicationId.textContent = application.application_id;
                row.appendChild(applicationId);

                // Role
                const role = document.createElement("td");
                role.textContent = application.role;
                row.appendChild(role);

                // Status
                const status = document.createElement("td");
                status.textContent = application.status;
                status.classList.add(application.status);
                row.appendChild(status);

                // Submitted Date
                const submittedDate = document.createElement("td");
                submittedDate.textContent = application.submitted_date;
                row.appendChild(submittedDate);

                // Reviewer Role
                const reviewerRole = document.createElement("td");
                reviewerRole.textContent = application.reviewer_role;
                row.appendChild(reviewerRole);

                // Action Column
                const actionCell = document.createElement("td");

                const reviewButton = document.createElement("button");
                reviewButton.textContent = "Review";
                reviewButton.classList.add("review-button");

                // Open Review Modal
                reviewButton.addEventListener("click", () => {

                    selectedApplicationId = application.application_id;

                    newStatus.value = application.status;

                    document.getElementById("review-app-id").textContent =
                        application.application_id;

                    document.getElementById("review-role").textContent =
                        application.role;

                    document.getElementById("review-status").textContent =
                        application.status;

                    document.getElementById("review-date").textContent =
                        application.submitted_date;

                    document.getElementById("reviewer-role").textContent =
                        application.reviewer_role;

                    reviewModal.style.display = "flex";
                });

                actionCell.appendChild(reviewButton);
                row.appendChild(actionCell);

                // Add Complete Row to Table
                tableBody.appendChild(row);
            });
        }

        // Filter and Sort Applications Function
        function filterApplications() {

            const searchText = searchInput.value.toLowerCase().trim();
            const selectedStatus = statusFilter.value;
            const selectedSort = sortFilter.value;

            let filteredApplications = data.filter(application => {

                const matchesSearch =
                    application.application_id.toLowerCase().includes(searchText) ||
                    application.role.toLowerCase().includes(searchText) ||
                    application.status.toLowerCase().includes(searchText);

                const matchesStatus =
                    selectedStatus === "all" ||
                    application.status === selectedStatus;

                return matchesSearch && matchesStatus;
            });

            // Sorting Applications
            if (selectedSort === "id-asc") {

                filteredApplications.sort((a, b) => {
                    return a.application_id.localeCompare(b.application_id);
                });

            } else if (selectedSort === "id-desc") {

                filteredApplications.sort((a, b) => {
                    return b.application_id.localeCompare(a.application_id);
                });
            }

            currentApplications = filteredApplications;
            currentPage = 1;

            displayApplications(currentApplications);
        }

        // Update Application Status
        updateStatusBtn.addEventListener("click", async () => {

            if (!selectedApplicationId) {
                return;
            }

            const updatedStatus = newStatus.value;

            // Prevent Duplicate Requests
            updateStatusBtn.disabled = true;
            updateStatusBtn.textContent = "Updating...";

            try {

                const response = await fetch(
                    `https://hireflow-recruiter-dashboard.onrender.com/api/applications/${selectedApplicationId}/status`,
                    {
                        method: "PATCH",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            status: updatedStatus
                        })
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Failed to update application status."
                    );
                }

                // Update Local Application Data
                const application = data.find(app => {
                    return app.application_id === selectedApplicationId;
                });

                if (application) {
                    application.status = result.application.status;
                }

                // Update Dashboard Counts
                updateDashboardCounts();

                // Update Modal Status
                document.getElementById("review-status").textContent =
                    result.application.status;

                // Refresh Table and Filters
                filterApplications();

                // Show Success Popup
                showFeedback(
                    "Success!",
                    "Application status updated successfully.",
                    true
                );

            } catch (error) {

                // Show Error Popup
                showFeedback(
                    "Update Failed!",
                    error.message,
                    false
                );

                console.error("Status Update Error:", error);

            } finally {

                updateStatusBtn.disabled = false;
                updateStatusBtn.textContent = "Update Status";
            }
        });

        // Close Review Modal
        closeReviewModal.addEventListener("click", () => {
            reviewModal.style.display = "none";
        });

        // Close Modal on Outside Click
        reviewModal.addEventListener("click", event => {

            if (event.target === reviewModal) {
                reviewModal.style.display = "none";
            }
        });

        // Search Event
        searchInput.addEventListener("input", filterApplications);

        // Status Filter Event
        statusFilter.addEventListener("change", filterApplications);

        // Sort Filter Event
        sortFilter.addEventListener("change", filterApplications);

        // Previous Button Event
        prevButton.addEventListener("click", () => {

            if (currentPage > 1) {
                currentPage--;
                displayApplications(currentApplications);
            }
        });

        // Next Button Event
        nextButton.addEventListener("click", () => {

            const totalPages = Math.ceil(
                currentApplications.length / recordsPerPage
            );

            if (currentPage < totalPages) {
                currentPage++;
                displayApplications(currentApplications);
            }
        });

        // Initial Dashboard Counts
        updateDashboardCounts();

        // Display Initial Applications
        displayApplications(currentApplications);

    })

    .catch(error => {

        // Hide Loading Message
        const loadingMessage = document.getElementById("loading-message");
        loadingMessage.style.display = "none";

        // Display Error Message
        const errorMessage = document.getElementById("error-message");

        if (errorMessage) {
            errorMessage.textContent =
                "Unable to load applications. Please try again later.";

            errorMessage.style.display = "block";
        }

        console.error("Error loading application data:", error);
    });
