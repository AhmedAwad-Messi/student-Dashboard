// Theme
const themeButton = document.querySelector("#theme-btn");
const savedTheme = localStorage.getItem("student-dashboard:theme");
const deviceTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
  ? "dark"
  : "light";

const applyTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent =
    theme === "dark" ? "Switch to light" : "Switch to dark";
};

applyTheme(
  savedTheme === "dark" || savedTheme === "light" ? savedTheme : deviceTheme,
);

themeButton.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("student-dashboard:theme", nextTheme);
});

// Name
const greeting = document.querySelector("#greeting");
const nameForm = document.querySelector("#name-form");
const nameInput = document.querySelector("#name-input");
const forgetNameButton = document.querySelector("#forget-name-btn");

const showGreeting = () => {
  const savedName = localStorage.getItem("student-dashboard:name");
  greeting.textContent = savedName
    ? `Welcome back, ${savedName}!`
    : "Welcome, student!";
};

showGreeting();

nameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (!name) return;
  localStorage.setItem("student-dashboard:name", name);
  nameInput.value = "";
  showGreeting();
});

forgetNameButton.addEventListener("click", () => {
  if (!localStorage.getItem("student-dashboard:name")) return;
  if (!window.confirm("Forget your saved name?")) return;
  localStorage.removeItem("student-dashboard:name");
  showGreeting();
});
