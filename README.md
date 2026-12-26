# Job Application Tracker

A MERN app that keeps job applications, their status and follow-up dates in one place, so nothing gets forgotten.

## Features
- Register and log in
- Add, edit and delete applications
- Search by company or role, and filter by status
- Reminder for follow-ups due by tomorrow
- Each user sees only their own applications

## Technologies
MongoDB Atlas, Mongoose, Express, React (Vite), Node.js, JWT, bcryptjs

## Architecture
React -> Express REST API -> Mongoose -> MongoDB Atlas

- `client/src`: React screens and the API helper
- `server/models`: database schemas
- `server/routes`: authentication and application APIs

## API
| Method | Path | Purpose |
|---|---|---|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Log in |
| GET, POST | /api/applications | List or add |
| PUT, DELETE | /api/applications/:id | Edit or delete |

## Setup
1. Install Node.js and create a MongoDB Atlas cluster.
2. `cd server`, then `npm install`.
3. Copy `.env.example` to `.env` and set `MONGO_URI`, `JWT_SECRET` and `PORT=5001`.

## Run
1. In `server`: `node server.js`
2. In `client`: `npm install`, then `npm run dev`
3. Open http://localhost:5173

## Screenshots

![Screenshot 1](screenshots/shot1.png)

![Screenshot 2](screenshots/shot2.png)

![Screenshot 3](screenshots/shot3.png)

## Testing (manual)
- Registration through the API returned 201
- Add, edit, delete, search and filter worked in the browser
- Data remained after refreshing
- Reminder showed jobs due today or tomorrow, and hid later and rejected ones

## Known limitations
- An expired login (after 1 day) does not log out automatically
- No email notifications, password reset or automated tests

## AI development experience
I used Code0 (CodeZero) in VS Code. I also used another AI assistant for step-by-step guidance and code.

### 1. Planning follow-up notifications
- Help: Code0 proposed email alerts with a daily scheduled job
- What I checked: the scope against my deadline
- Outcome: I did not approve it and added an in-app reminder

### 2. Reviewing registration validation
- Help: Code0 pointed out missing email format checks, password complexity rules and a name length limit
- What I checked: registered with the email "abc" using curl and got 201
- Outcome: added a server-side email format check for registration, and the same request now returns 400. Password rules and name limits are not yet added

### 3. Understanding route protection
- Help: Code0 explained that the middleware verifies the JWT, rejects invalid requests with 401, and supplies the user ID that keeps each user's data separate
- What I checked: sent an invalid token with curl and got 401 Unauthorized
- Outcome: confirmed that an invalid token is rejected, and noted that logout cannot revoke a token before it expires