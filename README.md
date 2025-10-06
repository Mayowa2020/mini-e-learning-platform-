# Mini E-Learning Platform — Prototype

This project is a frontend-only prototype for a simple e-learning platform built with **HTML, CSS, and JavaScript**.  
It showcases user authentication (sign-up, login, logout), a course catalog, course detail pages, lesson progress tracking, and completion badges — all with modern web standards and **no backend/server-side logic**.

---

## Features

- **User Registration & Login**
  - Users can sign up with a username and password (stored in browser memory for the session).
  - Login authenticates users by matching registered credentials.
  - User session is managed for the duration of the browser tab.

- **Course List & Details**
  - All courses are visible only after login.
  - Course catalog displays title, summary, and progress for each course.
  - Click on a course to view its details and lesson list.

- **Progress Tracking**
  - Mark lessons as completed individually.
  - Progress bar shows your advancement for each course.
  - Mark an entire course as completed with a single button.
  - Visual badge/label appears when a course is complete.

- **Logout**
  - Easily sign out from any page via the header navigation.

- **Error Handling**
  - Inline feedback for existing usernames, incorrect credentials, and empty fields.

---

## Folder Structure

project-folder/
├── index.html
├── css/
│ └── styles.css
├── js/
│ └── app.js
└── README.md

---

## Getting Started

### Clone or Download the Repo

Place Files According to the Structure Above

Ensure styles.css is inside css/ and app.js is inside js/.

### Use a Local Development Server

For security reasons, browsers may block local file includes. Serve via HTTP.

- VS Code Live Server: Right-click index.html → Open with Live Server
- Python 3 built-in server (from project-folder):

  ```python
    python -m http.server 5500
  ```

Then, open `http://127.0.0.1:5500/` in your browser.

### Log In or Sign Up

On first launch, sign up as a new user (username + password).  
Login, and you’ll see the main app with available courses.

---

## Correct index.html Links

Ensure your index.html references these paths:

```html
[<link rel="stylesheet" href="css/styles.css" /> ... <script src="js/app.js"></script> ```](https://)
```

---

## Important Notes

- **This is a prototype:** All data (users, progress, completions) is **reset when the page reloads**.
- **No persistent storage:** User accounts and course progression exist only in browser memory for the session.
- **No back-end:** For demonstration and UI/UX purposes only; not for production use.

---

## Customization

- To add, remove, or update courses, edit the `courses` array at the top of `app.js`.
- You can update styles in `styles.css` for colors, fonts, layout, and effects.

---

## Credits

Prototype built by [YOUR NAME or ORGANIZATION].  
Free to use, modify, and extend for learning or demonstration purposes.

---

## License

This project is released under the MIT License.
