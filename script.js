// Theme Toggle Functionality
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem("theme") || "light-mode";
body.classList.add(currentTheme);
updateThemeButton(currentTheme);

themeToggle.addEventListener("click", function () {
  if (body.classList.contains("light-mode")) {
    body.classList.remove("light-mode");
    body.classList.add("dark-mode");
    localStorage.setItem("theme", "dark-mode");
    updateThemeButton("dark-mode");
  } else {
    body.classList.remove("dark-mode");
    body.classList.add("light-mode");
    localStorage.setItem("theme", "light-mode");
    updateThemeButton("light-mode");
  }
});

function updateThemeButton(theme) {
  if (theme === "dark-mode") {
    themeToggle.textContent = "☀️ Light";
  } else {
    themeToggle.textContent = "🌙 Dark";
  }
}
