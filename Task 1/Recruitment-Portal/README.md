# HireFlow – Recruitment Dashboard

HireFlow is a responsive frontend recruitment dashboard designed to display and organize application records using JSON data.

## Features

- Dashboard overview with total, pending, open, and closed application counts.
- Dynamic application table.
- Search applications by Application ID, Role, or Status.
- Filter applications by status.
- Sort applications by Application ID (A-Z and Z-A).
- Pagination with 5 records per page.
- Loading and error message handling.
- No-results message when no matching records are found.
- Responsive design for desktop, tablet, and mobile devices.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- JSON
- Git and GitHub

## Project Structure

```text
HireFlow-Recruitment-Portal/
│
├── index.html
├── style.css
├── script.js
│
├── data/
│   └── mock-input.json
│
└── documentation/
    ├── workflow.md
    └── assumptions.md
```

## How to Run the Project

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Run `index.html` using the VS Code Live Server extension.
4. The dashboard will load application records from `data/mock-input.json`.

**Note:** Run the project using a local development server because the Fetch API is used to load JSON data.

## Data Information

The project uses fictional sample recruitment application records stored in a local JSON file.

## Project Limitations

- No backend or database integration.
- No authentication system.
- Application records are displayed but cannot be edited.
- Data is loaded from a local JSON file.

## Purpose

This project was developed as a frontend development practice task to demonstrate dashboard design, JSON data handling, DOM manipulation, search, filtering, sorting, pagination, and responsive web design.