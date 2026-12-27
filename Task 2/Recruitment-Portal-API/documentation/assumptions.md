# Assumptions and Decisions

## 1. Project Overview
The Recruitment Portal API is a backend application developed using Node.js and Express.js. It manages recruitment application records through REST API endpoints.

## 2. Data Storage
- Application data is stored in a local JSON file named `applications.json`.
- The JSON file is used instead of a database for this simulated project.
- Changes made through API requests are saved directly to the JSON file.

## 3. Application Details
Each application contains the following fields:
- `application_id`
- `role`
- `status`
- `submitted_date`
- `reviewer_role`

## 4. Application ID
- Every application must have a unique application ID.
- Duplicate application IDs are not allowed.
- Application ID is used to identify records during status updates.

## 5. Application Status
- The allowed application statuses are `pending`, `open`, and `closed`.
- Only these three values are accepted when updating an application status.
- Invalid status values are rejected.

## 6. API Validation
- All required fields must be provided when creating an application.
- Duplicate application IDs return a conflict response.
- Missing status values are rejected.
- Requests containing an invalid application ID return a not found response.

## 7. API Testing
- Postman is used to test API endpoints.
- GET, POST, and PATCH requests are tested with valid and invalid inputs.

## 8. Project Scope
- This task focuses on backend API development.
- No frontend interface or database integration is included.
- Application data is managed through the local JSON file.