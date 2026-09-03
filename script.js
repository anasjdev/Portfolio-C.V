const root = document.documentElement;
const themeButtons = document.querySelectorAll("[data-set-theme]");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.setTheme === theme));
  });
  if (themeMeta) {
    const isDark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    themeMeta.content = isDark ? "#171817" : "#f4f1ea";
  }
}

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const theme = button.dataset.setTheme;
    localStorage.setItem("portfolio-theme", theme);
    applyTheme(theme);
  });
});

const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
systemTheme.addEventListener("change", () => {
  if ((localStorage.getItem("portfolio-theme") || "system") === "system") applyTheme("system");
});

applyTheme(localStorage.getItem("portfolio-theme") || "system");
