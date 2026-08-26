NEXTSTEP NAVIGATOR
==================

Project type: Front-end competition website

HOW TO RUN
----------
1. Open the project folder.
2. Open index.html in a modern browser.
3. For the best local-development experience, use a simple local server such as VS Code Live Server.

MAIN FILES
----------
index.html              Main website entry point
login page.html         Dedicated Login / Sign Up page
login-page.css          Login page styling matched to the main website theme
login-page.js           Login, signup, validation, password toggle and local storage logic
css/style.css           Main website global styles and design tokens
css/components.css      Reusable UI component styles
css/responsive.css      Responsive layouts
js/script.js            Main website functionality and page rendering
js/animations.js        Website animations

LOGIN / SIGNUP SYSTEM
---------------------
- Header Log in button opens: login page.html
- Header Sign up button opens the Sign Up side directly.
- Sign-up validates name, email and password.
- Duplicate email addresses are blocked.
- Accounts are stored locally in the browser using localStorage.
- New passwords are stored as SHA-256 hashes when the browser supports Web Crypto.
- Legacy plain-password records from the original supplied form can still sign in for compatibility.
- Successful login/signup stores the current user and returns to index.html.
- The logged-in user's name is connected to the website user chip.
- Password visibility buttons are included.
- Social login buttons are safely prevented from doing nothing/navigating unexpectedly; real OAuth needs server-side/API setup.
- Forgot-password is intentionally shown as unavailable because a real reset flow requires an email/server backend.

IMPORTANT NOTE
--------------
This project uses localStorage because it is a front-end-only website. It is suitable for demo/competition purposes, not production authentication. A real production login system should use a secure backend, HTTPS, salted password hashing on the server, sessions/JWTs, rate limiting, CSRF protection and an email service for password resets.

BROWSER STORAGE KEYS
--------------------
techwizz-users
techwizz-current-user
nextstepProfile
nextstepBookmarks

LIVE WEBSITE LINK
-------------------
https://github.com/HayatKhan-Dev/NextStep_Navigator-Ticket_to_techwiz

Note:- the readme is purely created by maybe there are some biased informations that are unnecessary.