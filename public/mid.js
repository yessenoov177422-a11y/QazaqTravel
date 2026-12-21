
const themeToggle = document.querySelector("#theme-toggle");

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    if (themeToggle) themeToggle.textContent = "☀️";
  } else {
    document.body.classList.remove("dark");
    if (themeToggle) themeToggle.textContent = "🌙";
  }
}

function getSavedTheme() {
  return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}

function toggleTheme() {
  const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("theme", newTheme);
  applyTheme(newTheme);
}


applyTheme(getSavedTheme());

if (themeToggle) {
  themeToggle.addEventListener("click", toggleTheme);
}


const scrollTopBtn = document.querySelector("#scroll-top");

function updateScrollTopVisibility() {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("visible");
  } else {
    scrollTopBtn.classList.remove("visible");
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

if (scrollTopBtn) {
  window.addEventListener("scroll", updateScrollTopVisibility);
  scrollTopBtn.addEventListener("click", scrollToTop);
  updateScrollTopVisibility();
}
