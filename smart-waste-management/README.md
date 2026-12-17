# Smart Waste Management System (MERN Stack)

A role-based full-stack web application for citizens to report garbage-filled areas and for municipality administrators to track collection progress.

## Features
- User registration, login and logout using JWT authentication.
- Password hashing with bcrypt.
- Citizens can create reports and view only their own reports.
- Citizens can edit or delete their own reports only while status is `Reported`.
- Administrators can view all reports, filter by status, update status and delete reports.
- Admin dashboard shows counts for Reported, In Progress and Collected.
- Responsive React interface with form validation and protected routes.

## Technologies
React, React Router, Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcryptjs, Fetch API, Vite.

## Folder structure
```text
smart-waste-management/
  client/   React frontend
  server/   Express REST API and MongoDB models
  README.md
```

## Requirements
Install Node.js (LTS), npm, and create a MongoDB Atlas database.

## Run locally
1. Open a terminal in `server` and run `npm install`.
2. Copy `server/.env.example` to `server/.env` and fill in your own values.
3. Run `npm run dev` in `server`.
4. Open another terminal in `client` and run `npm install`.
5. Copy `client/.env.example` to `client/.env`.
6. Run `npm run dev` in `client` and open the Vite URL (normally `http://localhost:5173`).

## Environment variable names
Server `.env`:
- `PORT`
- `MONGO_URI`
- `JWT_SECRET`
- `CLIENT_URL`

Client `.env`:
- `VITE_API_URL`

Never commit real `.env` files, database credentials, or JWT secrets.

## Create an administrator account
Public registration deliberately creates only `user` accounts. To create an admin, first register a normal account, then use MongoDB Atlas Data Explorer to locate that user's document in the `users` collection and change `role` from `user` to `admin`. Log out and log back in so the new role is included in the JWT-backed user session. Do not expose an admin role selector in public registration.

## API endpoints
All report endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a user |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | Logged in | Current user |
| GET | `/api/reports` | User/Admin | User's own reports; admin sees all. Admin may pass `?status=Reported` etc. |
| POST | `/api/reports` | Logged in user | Create report |
| PUT | `/api/reports/:id` | Report owner | Edit while status is Reported |
| PATCH | `/api/reports/:id/status` | Admin | Move status to next stage |
| DELETE | `/api/reports/:id` | Owner/Admin | Delete; user only while Reported |
| GET | `/api/reports/summary/counts` | Admin | Status counts |

## Postman testing checklist
1. Register a user and copy the returned token.
2. Login with that user and set `Authorization: Bearer <token>` for report requests.
3. POST a report with `area`, `landmark`, `description` (10+ characters), and `wasteType` (`Household`, `Plastic`, `Construction`, or `Other`).
4. GET `/api/reports`; confirm the user sees only their own reports.
5. PUT `/api/reports/:id` while status is `Reported`; confirm it works. Try again after moving it to `In Progress`; it should be rejected.
6. Register a second account and promote it to admin in MongoDB Atlas as described above. Log in as admin.
7. As admin, GET `/api/reports`, GET `/api/reports/summary/counts`, filter with `?status=Reported`, PATCH a report to `In Progress`, then to `Collected`, and DELETE a report.
8. Confirm a normal user receives `403` when trying admin-only actions.

## Test logins for submission
Create your own test accounts after connecting MongoDB. Record the test email and password for one user and one admin in your submission document or private demo notes. Do not publish real personal passwords in this repository. Admin account: register first, then promote the role in Atlas.

## AI-assisted development record (sample prompts)
Use these prompts as a starting point, and keep only the ones you actually used:
1. "Create a Mongoose User schema with name, unique email, hashed-password storage field, and user/admin role validation." Checked the schema fields and confirmed password hashing occurs in the registration route.
2. "Help implement Express JWT middleware and role-based protection for user and admin report routes." Reviewed each route and tested unauthorized and forbidden requests in Postman.
3. "Review this React form for required-field validation and clear error messages." Manually tested empty fields, invalid email, short password, and short report description.
4. "Help write a README with setup instructions and REST API documentation." Compared every listed endpoint and environment variable against the source code.

## Deployment outline
- Create a MongoDB Atlas cluster and configure a database user and network access.
- Deploy the `server` folder to a Node-compatible host. Set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, and `PORT` in the host's environment settings.
- Deploy the `client` folder to a static hosting provider. Set `VITE_API_URL` to the deployed backend URL plus `/api`.
- Update the backend `CLIENT_URL` to the deployed frontend origin and redeploy.
- Test user and admin workflows on the live URL.

## Submission checklist
- [ ] Push both `client` and `server` folders to GitHub.
- [ ] Confirm `.env` and `node_modules` are excluded.
- [ ] Test all endpoints in Postman and save test evidence.
- [ ] Deploy and add the live URL, or record a local demo if deployment is unavailable.
- [ ] Capture screenshots of Login, Report Garbage, My Reports and Admin Dashboard.
- [ ] Add only the AI prompts actually used and describe how you checked the output.

## Frontend JSX configuration note
The `client/vite.config.js` file configures `@vitejs/plugin-react` with the automatic JSX runtime. React is also explicitly imported in JSX source files for compatibility with classic JSX transforms. Keep this configuration file when running the project; it prevents `React is not defined` errors.

## Editing a report
On the My Reports page, a citizen can edit or delete a report only while its status is `Reported`. The API independently checks report ownership and status, so the restriction is enforced on the server as well as in the interface.
