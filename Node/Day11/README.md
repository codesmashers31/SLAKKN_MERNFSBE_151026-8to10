# Alpine account app

## Run locally

Start MongoDB. In `server/.env`, set `MONGO_URI` to your MongoDB connection string and `PORT` to `5000`. Keep a private, random `SESSION_SECRET` in that file so sign-ins survive server restarts. If the key is missing, the server creates a temporary one on startup.

From the Day11 folder, start Express in one PowerShell terminal.

```powershell
cd server
npm.cmd install
npm.cmd run dev
```

Start Vite in another terminal.

```powershell
cd client
npm.cmd install
npm.cmd run dev
```

Open [the local website](http://localhost:5173/). Vite forwards `/api` to Express on port 5000. If you change the backend port, update `client/vite.config.js` too.

## Follow the account flow

1. [SignUp.jsx](client/src/pages/SignUp.jsx) sends the name, email and password to `POST /api/auth/register`. On success it takes you to `/login` with the email filled in.
2. [SignIn.jsx](client/src/pages/SignIn.jsx) sends the credentials to `POST /api/auth/login`. The [controller](server/controllers/authController.js) checks the password with bcrypt, starts a session and returns the profile in `data.checkEmail`.
3. [App.jsx](client/src/App.jsx) keeps that profile in React state. React Router takes signed-in users to [Dashboard.jsx](client/src/pages/Dashboard.jsx), which shows their name, email, join date and user ID.
4. On refresh, `GET /api/auth/session` restores the profile using the session cookie. **Keep me signed in** sets the cookie lifetime to 30 days. Otherwise the browser uses a session cookie.
5. **Sign out** calls `POST /api/auth/logout` to end the session, clears the profile and returns to `/login`.

The original `Login.jsx` and `Register.jsx` are still available for reference. The new pages share [AuthForm.jsx](client/src/components/AuthForm.jsx) and [AuthLayout.jsx](client/src/components/AuthLayout.jsx). Tailwind CSS uses the Vite plugin and [index.css](client/src/index.css).
