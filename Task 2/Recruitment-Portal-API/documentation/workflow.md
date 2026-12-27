# Application API Workflow

## 1. Server Setup
- The application uses Node.js and Express.js.
- The server runs on port 5000.
- The `express.json()` middleware is used to read JSON request bodies.
- All application routes use the base path `/api/applications`.

## 2. GET API – Fetch Applications
**Endpoint:** `GET /api/applications`

Workflow:
1. The client sends a GET request.
2. The request reaches the application route.
3. The controller reads data from `applications.json`.
4. JSON data is converted into a JavaScript array.
5. The application records are returned as a JSON response.

## 3. POST API – Create Application
**Endpoint:** `POST /api/applications`

Workflow:
1. The client sends application details in the request body.
2. The controller checks whether all required fields are provided.
3. The controller checks whether the application ID already exists.
4. If the ID already exists, a conflict response is returned.
5. If validation succeeds, the new application is added to the array.
6. The updated data is saved in `applications.json`.
7. A success response is returned.

## 4. PATCH API – Update Application Status
**Endpoint:** `PATCH /api/applications/:id/status`

Workflow:
1. The client sends the application ID through the URL.
2. The new status is received through the request body.
3. The controller checks whether the status is provided.
4. The controller validates the status against the allowed values: `pending`, `open`, and `closed`.
5. The controller reads application records from `applications.json`.
6. The requested application is searched using its application ID.
7. If the application is not found, a not found response is returned.
8. If the application exists, its status is updated.
9. The updated data is saved in `applications.json`.
10. A success response is returned.

## 5. Error Handling
The API uses appropriate HTTP status codes:
- `200` – Successful request.
- `201` – Application created successfully.
- `400` – Invalid or missing input.
- `404` – Application not found.
- `409` – Duplicate application ID.

## 6. API Testing
All API endpoints are tested using Postman with valid and invalid request data.