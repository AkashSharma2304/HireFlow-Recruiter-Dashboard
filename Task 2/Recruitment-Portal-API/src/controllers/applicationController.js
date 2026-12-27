const fs = require("fs");
const path = require("path");

const applicationsFilePath = path.join(__dirname, "../../data/applications.json");


const getApplications = (req, res, next) => {
    try {
        const data = fs.readFileSync(applicationsFilePath, "utf-8");
        const applications = JSON.parse(data);

        res.json(applications);
    } catch (error) {
        next(error);
    }
};

const createApplication = (req, res, next) => {
    try {
        const newApplication = req.body || {};

        const requiredFields = [
            "application_id",
            "role",
            "status",
            "submitted_date",
            "reviewer_role"
        ];

        const hasMissingFields = requiredFields.some((field) => {
            return !newApplication[field] ||
                (typeof newApplication[field] === "string" &&
                newApplication[field].trim() === "");
        });

        if (hasMissingFields) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const data = fs.readFileSync(applicationsFilePath, "utf-8");
        const applications = JSON.parse(data);

        const existingApplication = applications.find(
            (application) =>
                application.application_id === newApplication.application_id
        );

        if (existingApplication) {
            return res.status(409).json({
                message: "Application ID already exists"
            });
        }

        applications.push(newApplication);

        fs.writeFileSync(
            applicationsFilePath,
            JSON.stringify(applications, null, 4)
        );

        res.status(201).json({
            message: "Application created successfully",
            application: newApplication
        });

    } catch (error) {
        next(error);
    }
};

const updateApplicationStatus = (req, res, next) => {
    try {
        const applicationId = req.params.id;
        const { status } = req.body || {};
        if (!status) {
            return res.status(400).json({
                message: "Status is required"
            });
        }
        const allowedStatuses = ["pending", "open", "closed"];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status. Allowed values are pending, open, closed"
            });
        }
        const data = fs.readFileSync(applicationsFilePath, "utf-8");
        const applications = JSON.parse(data);
        const application = applications.find(
            (app) => app.application_id === applicationId
        );
        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }
        application.status = status;
        fs.writeFileSync(
            applicationsFilePath,
            JSON.stringify(applications, null, 4)
        );
        res.status(200).json({
            message: "Application status updated successfully",
            application: application
        });
    } catch (error) {
        next(error);
    }

};

module.exports = { getApplications, createApplication, updateApplicationStatus };
