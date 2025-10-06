// ===== Demo user store and session =====
// Array to hold registered users { username, password }
const users = [];
// Session data (null if not logged in)
let currentUser = null;

// ===== Course array (same as before) =====
const courses = [
	{
		id: 1,
		title: "HTML & CSS Basics",
		description: "Learn the fundamentals of web development: HTML & CSS.",
		lessons: [
			"Intro to HTML",
			"HTML Elements & Structure",
			"CSS Selectors & Properties",
			"Building Your First Web Page",
		],
		completed: false,
		progress: 0,
	},
	{
		id: 2,
		title: "JavaScript Essentials",
		description: "Explore the basics of JavaScript for interactive websites.",
		lessons: [
			"Variables & Data Types",
			"Functions and Scope",
			"DOM Manipulation",
			"Event Handling",
		],
		completed: false,
		progress: 0,
	},
	{
		id: 3,
		title: "Responsive Design",
		description: "Design web pages that look great on all devices.",
		lessons: ["Fluid Layouts", "Media Queries", "Flexbox", "Grid"],
		completed: false,
		progress: 0,
	},
];

// Main container reference
const app = document.getElementById("app");
let selectedCourseId = null;

// ==== Render login/signup form ====
function renderAuthForm(showLogin = true, errorMsg = "", successMsg = "") {
	app.innerHTML = `
    <h1>Mini E-Learning Platform</h1>
    <div class="form-section">
      ${errorMsg ? `<div class="error-msg">${errorMsg}</div>` : ""}
      ${successMsg ? `<div class="success-msg">${successMsg}</div>` : ""}
      <form id="authForm">
        <input type="text" id="username" placeholder="Username" required />
        <input type="password" id="password" placeholder="Password" required />
        <button class="btn" type="submit">${
					showLogin ? "Login" : "Sign Up"
				}</button>
      </form>
      <div style="margin-top:16px;">
        ${
					showLogin
						? `Don't have an account? <a href="#" id="showSignup">Sign Up</a>`
						: `Already registered? <a href="#" id="showLogin">Login</a>`
				}
      </div>
    </div>
  `;

	// Toggle between Login and Sign Up
	if (showLogin) {
		document.getElementById("showSignup").onclick = (e) => {
			e.preventDefault();
			renderAuthForm(false);
		};
		document.getElementById("authForm").onsubmit = handleLogin;
	} else {
		document.getElementById("showLogin").onclick = (e) => {
			e.preventDefault();
			renderAuthForm(true);
		};
		document.getElementById("authForm").onsubmit = handleSignUp;
	}
}

// ==== Login handler ====
function handleLogin(e) {
	e.preventDefault();
	const username = document.getElementById("username").value.trim();
	const password = document.getElementById("password").value;
	const user = users.find(
		(u) =>
			u.username.toLowerCase() === username.toLowerCase() &&
			u.password === password
	);
	if (user) {
		currentUser = user;
		renderHome();
	} else {
		renderAuthForm(true, "Invalid username or password.");
	}
}

// ==== Sign-up handler ====
function handleSignUp(e) {
	e.preventDefault();
	const username = document.getElementById("username").value.trim();
	const password = document.getElementById("password").value;
	if (!username || !password) {
		renderAuthForm(false, "Please enter both username and password.");
		return;
	}
	// Check for duplicate usernames
	const exists = users.some(
		(u) => u.username.toLowerCase() === username.toLowerCase()
	);
	if (exists) {
		renderAuthForm(false, "Username already exists.");
		return;
	}
	// Add user to array and show success message
	users.push({ username, password });
	renderAuthForm(true, "", "Account created successfully! Please log in.");
}

// ==== Render header bar ====
function renderHeader() {
	return `
    <div class="header-bar">
      <span>Welcome, ${currentUser ? currentUser.username : "Guest"}</span>
      <button class="btn" onclick="logoutUser()">Logout</button>
    </div>
  `;
}

// ==== Logout handler ====
window.logoutUser = function () {
	currentUser = null;
	renderAuthForm(true, "", "Signed out successfully.");
};

// ==== Render course list (home) ====
function renderHome() {
	if (!currentUser) {
		renderAuthForm(true);
		return;
	}
	selectedCourseId = null;
	let html = renderHeader();
	html += `
    <h2>Available Courses</h2>
    <ul class="course-list">
  `;
	courses.forEach((course) => {
		html += `
      <li onclick="showCourse(${course.id})">
        <strong>${course.title}</strong>
        <div style="margin: 8px 0 4px 0;">${course.description}</div>
        <span class="progress">
          Progress: ${
						course.completed
							? "100%"
							: Math.round((course.progress / course.lessons.length) * 100) +
							  "%"
					}
          ${
						course.completed
							? '<span class="completed-label">Completed</span>'
							: ""
					}
        </span>
      </li>
    `;
	});
	html += "</ul>";
	app.innerHTML = html;
}

// ==== Render course detail ====
window.showCourse = function (id) {
	if (!currentUser) {
		renderAuthForm(true);
		return;
	}
	selectedCourseId = id;
	const course = courses.find((c) => c.id === id);
	if (!course) {
		renderHome();
		return;
	}
	let html = renderHeader();
	html += `
    <span class="back-link" onclick="renderHome()">← All Courses</span>
    <h2>${course.title}</h2>
    <div style="margin-bottom:15px;">${course.description}</div>
    <div class="progress">
      Progress: ${
				course.completed
					? "100%"
					: Math.round((course.progress / course.lessons.length) * 100) + "%"
			}
      ${
				course.completed ? '<span class="completed-label">Completed</span>' : ""
			}
    </div>
    <h3>Lessons</h3>
    <ul class="lesson-list">
  `;
	course.lessons.forEach((lesson, idx) => {
		html += `
      <li>
        ${lesson}
        ${
					course.progress > idx
						? '<span style="color:#27ae60;margin-left:8px;">✓ Done</span>'
						: ""
				}
        ${
					course.progress === idx && !course.completed
						? `
          <button class="btn" onclick="markLesson(${course.id}, ${idx})">Mark as done</button>
        `
						: ""
				}
      </li>
    `;
	});
	html += "</ul>";
	if (!course.completed) {
		html += `
      <button class="btn" style="margin:20px 0 0 0;" onclick="markCourseCompleted(${course.id})">
        Mark Course as Completed
      </button>
    `;
	} else {
		html += `<div style="margin:18px 0; color:#2ecc71; font-weight:bold;">You've completed this course!</div>`;
	}
	app.innerHTML = html;
};

// ==== Mark lesson as done ====
window.markLesson = function (courseId, lessonIdx) {
	if (!currentUser) {
		renderAuthForm(true);
		return;
	}
	const course = courses.find((c) => c.id === courseId);
	if (course && course.progress === lessonIdx) {
		course.progress += 1;
		if (course.progress >= course.lessons.length) {
			course.completed = true;
		}
		showCourse(courseId);
	}
};

// ==== Mark course as completed ====
window.markCourseCompleted = function (courseId) {
	if (!currentUser) {
		renderAuthForm(true);
		return;
	}
	const course = courses.find((c) => c.id === courseId);
	if (course) {
		course.completed = true;
		course.progress = course.lessons.length;
		showCourse(courseId);
	}
};

// ==== Show login/sign-up first ====
renderAuthForm(true);
