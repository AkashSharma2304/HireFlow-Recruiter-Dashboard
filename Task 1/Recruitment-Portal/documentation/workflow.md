# HireFlow – Project Workflow

## 1. Project Overview
HireFlow is a frontend-based recruitment dashboard designed to display and manage application records using JSON data.

## 2. Data Loading
- The application fetches data from `data/mock-input.json` using JavaScript Fetch API.
- The response is checked to ensure the request is successful.
- A loading message is displayed while the data is being fetched.
- If the request fails, an appropriate error message is displayed.

## 3. Dashboard Statistics
After successfully loading the data:
- Total Applications displays the total number of records.
- Pending displays the number of pending applications.
- Open displays the number of open applications.
- Closed displays the number of closed applications.

## 4. Application Table
- Application records are dynamically displayed in an HTML table.
- The table contains Application ID, Role, Status, Submitted Date, and Reviewer Role.
- Status values are visually highlighted using different CSS styles.

## 5. Search Functionality
Users can search application records using:
- Application ID
- Role
- Status

The table updates automatically according to the search input.

## 6. Status Filtering
Users can filter applications by selecting:
- All Statuses
- Pending
- Open
- Closed

## 7. Sorting Functionality
Users can sort application records by:
- Application ID (A-Z)
- Application ID (Z-A)

## 8. Pagination
- A maximum of 5 application records are displayed per page.
- Previous and Next buttons allow navigation between pages.
- Page information displays the current page and total pages.
- Pagination buttons are disabled when navigation is not possible.

## 9. Empty Results Handling
When no records match the search or filter conditions, the dashboard displays a "No applications found" message.

## 10. Responsive Design
The dashboard layout adjusts for desktop, tablet, and mobile screens using CSS media queries.