# Recruitment Portal API

A backend REST API built using **Node.js** and **Express.js** to manage recruitment application records. The API allows users to fetch applications, create new applications, and update application statuses through HTTP requests.

## 1. Project Overview

The Recruitment Portal API is a simulated backend project developed to manage recruitment application data.

It provides REST API endpoints for handling application records and performs input validation to maintain data consistency.

Application records are stored in a local JSON file instead of a database.

## 2. Features

- Fetch all recruitment applications.
- Create new application records.
- Update application status.
- Validate required fields.
- Prevent duplicate application IDs.
- Validate allowed application statuses.
- Handle invalid application IDs.
- Centralized error handling.
- Custom request logging middleware.
- Environment-based server configuration.
- JSON file-based data storage.

## 3. Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework.
- **JavaScript** – Programming language.
- **JSON** – Local data storage.
- **Postman** – API testing.
- **dotenv** – Environment variable management.
- **Nodemon** – Automatic server restart during development.

## 4. Project Folder Structure

```text
Recruitment-Portal-API/
│
├── data/
│   ├── applications.json
│   └── practice-data.csv
│
├── documentation/
│   ├── assumptions.md
│   ├── workflow.md
│   └── validation-results.csv
│
├── src/
│   ├── controllers/
│   │   └── applicationController.js
│   │
│   ├── middleware/
│   │   └── requestLogger.js
│   │
│   ├── routes/
│   │   └── applicationRoutes.js
│   │
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 5. Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Postman
- Visual Studio Code (recommended)

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to the Project Folder

```bash
cd Recruitment-Portal-API
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root directory.

```env
PORT=5000
```

### Step 5: Start the Development Server

```bash
npm run dev
```

The server will start on the configured port.

Default local URL:

```text
http://localhost:5000
```

## 6. API Endpoints

Base URL:

```text
http://localhost:5000/api/applications
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Fetch all applications |
| POST | `/api/applications` | Create a new application |
| PATCH | `/api/applications/:id/status` | Update application status |

## 7. API Request Examples

### GET – Fetch Applications

```http
GET http://localhost:5000/api/applications
```

Returns all available application records.

### POST – Create Application

```http
POST http://localhost:5000/api/applications
```

Request Body:

```json
{
    "application_id": "APP-101",
    "role": "Developer",
    "status": "pending",
    "submitted_date": "2026-12-15",
    "reviewer_role": "admin"
}
```

Successful Response:

```json
{
    "message": "Application created successfully",
    "application": {
        "application_id": "APP-101",
        "role": "Developer",
        "status": "pending",
        "submitted_date": "2026-12-15",
        "reviewer_role": "admin"
    }
}
```

### PATCH – Update Application Status

```http
PATCH http://localhost:5000/api/applications/APP-101/status
```

Request Body:

```json
{
    "status": "open"
}
```

Successful Response:

```json
{
    "message": "Application status updated successfully",
    "application": {
        "application_id": "APP-101",
        "role": "Developer",
        "status": "open",
        "submitted_date": "2026-12-15",
        "reviewer_role": "admin"
    }
}
```

## 8. Validation and Error Handling

The API performs validation to handle invalid requests.

- All required application fields must be provided.
- Empty or whitespace-only required fields are rejected.
- Duplicate application IDs are not allowed.
- Only `pending`, `open`, and `closed` statuses are accepted.
- Missing status values are rejected.
- Invalid application IDs return a not found response.

### HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Successful request |
| 201 | Application created successfully |
| 400 | Bad request or invalid input |
| 404 | Application not found |
| 409 | Duplicate application ID |
| 500 | Internal server error |

## 9. Middleware and Error Handling

### Request Logger Middleware

A custom middleware logs incoming HTTP requests, including:

- HTTP method
- Request URL
- Request time

### Centralized Error Handling

A centralized error-handling middleware catches forwarded errors and returns a generic internal server error response.

## 10. Data Storage

Application records are stored in:

```text
data/applications.json
```

The project uses a local JSON file for reading, creating, and updating application records.

No external database is used in this simulated project.

## 11. API Testing

All API endpoints are tested using **Postman**.

Testing includes:

- GET application records.
- POST new application records.
- POST with missing required fields.
- POST with duplicate application IDs.
- PATCH with valid status.
- PATCH with missing status.
- PATCH with invalid status.
- PATCH with invalid application ID.

Detailed testing results are available in:

```text
documentation/validation-results.csv
```

## 12. Project Documentation

Additional project documentation is available in the `documentation` folder:

- `assumptions.md` – Project assumptions and implementation decisions.
- `workflow.md` – Application API workflow.
- `validation-results.csv` – API testing results.

## 13. Project Scope

This project focuses on backend REST API development.

- No frontend interface is included.
- No database integration is included.
- Application records are managed through a local JSON file.
- The API is designed as a simulated recruitment application management system.

## 14. Author

**Akash Sharma**

Recruitment Portal API – SWYNEX Internship Task 2