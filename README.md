# HireFlow – Recruiter Dashboard

A recruiter dashboard developed as part of the SWYNEX Full Stack Development Internship. This project integrates the frontend from Task 1 and the backend API from Task 2 into one working recruitment management application.

## Project Overview

HireFlow helps recruiters view, search, filter, review, and update job applications through a centralized dashboard.

Task 3 focuses on integrating the existing frontend with the backend API and improving the recruiter review workflow.

## Project Structure

```text
Task 3 - Recruiter Dashboard/
│
├── Task 1 - Recruitment Portal/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── data/
│   └── documentation/
│
├── Task 2 - Recruitment Portal API/
│   ├── src/
│   ├── data/
│   ├── package.json
│   └── .env.example
│
├── documentation/
│   ├── test-cases.md
│   ├── validation-results.csv
│   └── screenshots/
│
└── README.md
```

## Features

- Integrated frontend and backend.
- Dashboard with application statistics.
- View application records.
- Search applications by ID or role.
- Filter applications by status.
- Sort application records.
- Pagination for application records.
- Recruiter review modal.
- Update application status using the PATCH API.
- Loading and error messages.
- Success and error feedback popup.
- Automatic dashboard count updates after status changes.

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js
- REST API
- JSON file-based storage

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Retrieve all applications |
| POST | `/api/applications` | Create a new application |
| PATCH | `/api/applications/:id/status` | Update application status |

### Allowed Application Statuses

- Pending
- Open
- Closed

## Installation and Setup

### 1. Backend Setup

Open the Task 2 backend folder in the terminal:

```bash
cd "Task 2 - Recruitment Portal API"
```

Install dependencies:

```bash
npm install
```

Start the backend server:

```bash
npm run dev
```

The API runs at:

```text
http://localhost:5000
```

### 2. Frontend Setup

Open the Task 1 frontend folder in VS Code.

Run `index.html` using the Live Server extension.

The frontend communicates with the backend API at:

```text
http://localhost:5000/api/applications
```

Make sure the backend server is running before using the dashboard.

## Testing

The project was tested for:

- Application data loading.
- Search and filtering.
- Sorting and pagination.
- Recruiter review modal.
- Application status updates.
- Dashboard statistics after status changes.
- Loading and error states.
- API request and response handling.

Detailed validation results and screenshots are available in the `documentation/` folder.

## Data and Limitations

- The project uses synthetic application data for demonstration and testing.
- Application records are stored in a local JSON file.
- No production database is connected.
- Authentication and role-based access control are not implemented.
- The backend must be running locally for frontend API functionality.

## Internship Information

**Organization:** SWYNEX  
**Internship:** Full Stack Development  
**Task:** Task 3 – Integrate Recruiter Dashboard  
**Project:** HireFlow – Recruiter Dashboard

## Author

Akash Sharma

---

*This project was developed for learning and demonstration purposes as part of the SWYNEX internship.*
