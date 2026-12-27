# HireFlow – Project Assumptions

## 1. Data Assumptions
- Application data is provided through a local JSON file.
- All records are fictional sample data created for practice purposes.
- Each application has a unique Application ID.
- The JSON file contains the following fields:
  - `application_id`
  - `role`
  - `status`
  - `submitted_date`
  - `reviewer_role`

## 2. Application Status
The supplied dataset uses three application statuses:
- Pending
- Open
- Closed

These status values are used for dashboard statistics, filtering, and visual highlighting.

## 3. Search Assumptions
- Search is case-insensitive.
- Search checks Application ID, Role, and Status.
- Partial text matches are supported.

## 4. Sorting Assumptions
- Application IDs are sorted alphabetically using string comparison.
- Both ascending and descending sorting are supported.
- Chronological date sorting is not enabled because the supplied Submitted Date values are placeholders rather than actual dates.

## 5. Pagination Assumptions
- Each page displays a maximum of 5 records.
- Pagination updates according to the filtered results.
- Changing search, filter, or sorting resets the current page to the first page.

## 6. Technical Assumptions
- The project uses HTML, CSS, and Vanilla JavaScript.
- No backend or database is connected.
- Data is loaded from the local JSON file through the Fetch API.
- The project should run through a local development server, such as VS Code Live Server.

## 7. Project Limitations
- Application records are not editable.
- No authentication or user management is implemented.
- Data is not stored in a database.
- The dashboard is a frontend practice project, not a production recruitment system.