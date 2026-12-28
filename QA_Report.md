# QUALITY ASSURANCE (QA) REPORT
## HireFlow – Recruitment Portal

**Project Name:** HireFlow – Recruitment Portal  
**Internship Organization:** SWYNEX  
**Task:** Task 4 – Test and Deploy Demo  
**Intern Name:** Akash Sharma  
**Testing Date:** 28 December 2026  
**Project Type:** Recruitment Management Dashboard  
**Environment:** Local Development / Demo Environment  
**Testing Type:** Manual Testing, API Testing, Integration Testing and Validation Testing

---

## 1. Project Overview

HireFlow is a recruitment management portal designed to help recruiters manage and review job applications.

The application provides an interactive dashboard where recruiters can view applications, search records, filter applications by status, sort records, navigate through pages and review individual applications.

The frontend communicates with a backend REST API to retrieve and update application data.

The project uses synthetic practice data and is intended for demonstration and educational purposes.

## 2. Objectives of Testing

The main objectives of quality assurance testing were:

1. Verify that the recruitment dashboard loads correctly.
2. Check search, filtering, sorting and pagination functionality.
3. Verify backend API endpoints.
4. Test frontend and backend integration.
5. Validate API input and error handling.
6. Check that application status updates work correctly.
7. Identify errors and limitations before demo deployment.
8. Prepare testing evidence and documentation.

## 3. Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js |
| Backend Framework | Express.js |
| API Type | REST API |
| Data Storage | JSON File |
| API Testing | Browser / Manual API Requests |
| Development Environment | Visual Studio Code |
| Local Server | Live Server / Node.js |

## 4. Test Environment

Testing was performed using the local development environment.

**Frontend URL:** http://127.0.0.1:5500  
**Backend URL:** http://localhost:5000  
**API Endpoint:** http://localhost:5000/api/applications

**Test Data:**
- Synthetic recruitment application records.
- Application ID, role, status, submitted date and reviewer role.
- Permitted statuses: pending, open and closed.

No real candidate or confidential customer information was used.

## 5. Frontend Testing

The following frontend test cases were performed.

| Test ID | Test Case | Expected Result | Observed Result | Status |
|---|---|---|---|---|
| FE-01 | Dashboard Loading | Dashboard data should display correctly. | Dashboard data displayed. | PASS |
| FE-02 | Search by Application ID | Matching application should appear. | Matching record displayed. | PASS |
| FE-03 | Search by Role | Applications matching the role should appear. | Matching records displayed. | PASS |
| FE-04 | Status Filter | Pending, Open and Closed filters should work. | Status filtering worked. | PASS |
| FE-05 | Sorting | Application IDs should be sorted correctly. | Sorting worked. | PASS |
| FE-06 | Pagination | Five records should display per page. | Pagination worked. | PASS |
| FE-07 | Review Button | Review modal should open. | Review modal opened. | PASS |
| FE-08 | Close Modal | Modal should close correctly. | Modal closed successfully. | PASS |

**Frontend Testing Result:** 8 out of 8 reported tests passed.

## 6. Backend API Testing

Backend API testing was performed to verify the functionality of the REST API endpoints.

| Test ID | Test Case | Expected Result | Observed Result | Status |
|---|---|---|---|---|
| API-01 | GET Applications | API should return application records. | Application records returned. | PASS |
| API-02 | POST Application | New application should be created. | New application was created. | PASS |
| API-03 | Duplicate Application ID | API should reject duplicate records with HTTP 409. | Duplicate request was rejected. | PASS |
| API-04 | PATCH Application Status | Application status should be updated. | Status was updated. | PASS |

### API Endpoints

**GET /api/applications**

Used to retrieve all application records.

**POST /api/applications**

Used to create a new application.

**PATCH /api/applications/:id/status**

Used to update the status of an existing application.

**Backend Testing Result:** 4 out of 4 reported tests passed.

## 7. Integration Testing

Integration testing was performed to verify communication between the frontend dashboard and backend API.

| Test ID | Test Case | Expected Result | Observed Result | Status |
|---|---|---|---|---|
| INT-01 | Frontend and Backend Connection | Dashboard should retrieve data from API. | Data loaded from backend API. | PASS |
| INT-02 | Loading Screen | Loading animation should appear during data loading. | Loading animation displayed. | PASS |
| INT-03 | API Failure Handling | Error message should appear if API request fails. | Error message displayed. | PASS |
| INT-04 | Status Update Integration | PATCH request should update backend status. | Backend status updated. | PASS |
| INT-05 | Dashboard Counts | Dashboard counts should reflect application data. | Counts updated correctly. | PASS |
| INT-06 | Success Popup | Success message should appear after successful update. | Success popup displayed. | PASS |
| INT-07 | Error Popup | Error message should appear if update fails. | Error popup displayed. | PASS |

**Integration Testing Result:** 7 out of 7 reported tests passed.

## 8. API Validation Testing

Additional validation tests were performed to check invalid input and error handling.

| Test ID | Test Case | Expected Result | Observed Result | Status |
|---|---|---|---|---|
| VAL-01 | Invalid Status | API should reject unsupported status with HTTP 400. | Invalid status was rejected. | PASS |
| VAL-02 | Missing Status | API should reject a request without status with HTTP 400. | Missing status was rejected. | PASS |
| VAL-03 | Non-existing Application ID | API should return HTTP 404. | Application not found response returned. | PASS |

**Validation Testing Result:** 3 out of 3 reported tests passed.

## 9. Security and Access Control Testing

Security testing is important before deploying a demo application.

| Test ID | Test Case | Expected Result | Status |
|---|---|---|---|
| SEC-01 | Unauthorized API Access | Restricted endpoints should reject unauthorized requests if authentication is required. | PENDING VERIFICATION |
| SEC-02 | Invalid API Input | Invalid input should be rejected. | PASS |
| SEC-03 | Duplicate Application Submission | Duplicate application IDs should not be accepted. | PASS |

**Security Note:** The current project is a demonstration application. Authentication and role-based access control have not been confirmed. Unauthorized access protection must not be claimed unless it has actually been implemented and tested.

## 10. Overall Testing Summary

| Testing Category | Total Test Cases | Reported Passed | Pending |
|---|---:|---:|---:|
| Frontend Testing | 8 | 8 | 0 |
| Backend API Testing | 4 | 4 | 0 |
| Integration Testing | 7 | 7 | 0 |
| API Validation Testing | 3 | 3 | 0 |
| Security Testing | 1 | 0 | 1 |
| **Total** | **23** | **22** | **1** |

**Reported Test Pass Rate:** 100% for the 22 completed test cases.

The security test is excluded from the completed-test pass rate because it is pending verification.

## 11. Issues and Error Handling

The following error-handling scenarios were checked:

1. API loading failure displays an error message.
2. Invalid application status is rejected.
3. Missing status is rejected.
4. Duplicate application IDs are rejected.
5. Non-existing application IDs return an appropriate error.
6. Failed status updates display an error popup.

These checks help improve the reliability and usability of the application.

## 12. Limitations

1. The project uses JSON file-based storage instead of a production database.
2. The application is developed for demonstration and educational purposes.
3. Authentication and role-based access control have not been verified.
4. The application has not been evaluated under large-scale production traffic.
5. Deployment and live URL verification are separate activities and must be completed before claiming successful deployment.

## 13. Deployment Details

**Deployment Status:** Pending final verification.

The application is intended to be deployed as a demonstration project.

Before final submission, the following items should be verified:

- Frontend deployment is accessible.
- Backend API is deployed and accessible.
- Frontend successfully communicates with the deployed API.
- Application data loads on the deployed website.
- Status updates work on the deployed environment.
- Error handling works on the deployed environment.

**Live Demo URL:** [Add deployed frontend URL]

**Backend API URL:** [Add deployed backend URL]

## 14. Evidence and Screenshots

The following screenshots or logs should be attached as testing evidence:

| Evidence ID | Screenshot / Evidence |
|---|---|
| E-01 | Recruitment dashboard displaying application records |
| E-02 | Search functionality |
| E-03 | Status filter |
| E-04 | Pagination showing five records |
| E-05 | Review modal |
| E-06 | GET API response |
| E-07 | POST API response |
| E-08 | Duplicate Application ID error (409) |
| E-09 | PATCH status update response |
| E-10 | Invalid status response (400) |
| E-11 | Missing status response (400) |
| E-12 | Non-existing application response (404) |
| E-13 | Loading screen |
| E-14 | API failure message |
| E-15 | Successful status update popup |
| E-16 | Deployed website and live API verification |

Attach actual screenshots or logs corresponding to the tests performed. Do not use placeholder images as evidence.

## 15. Conclusion

The HireFlow Recruitment Portal was tested across frontend functionality, backend API operations, frontend-backend integration and API input validation.

A total of 22 test cases have been reported as successfully completed. The dashboard loading, searching, filtering, sorting, pagination, application review, API operations and error-handling functionality worked as expected during the reported tests.

Security access-control verification and final deployment checks remain to be completed or documented.

The project is suitable for the next demo preparation stage after the remaining checks are completed.

---

**Prepared By:** Akash Sharma  
**Project:** HireFlow – Recruitment Portal  
**Organization:** SWYNEX  