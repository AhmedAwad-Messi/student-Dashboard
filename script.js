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
