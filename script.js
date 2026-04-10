document.addEventListener("DOMContentLoaded", () => {
  console.log("Portfólio profissional carregado 🚀");
});


document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("theme-toggle");
  const body = document.body;

  // Carrega tema salvo
  const theme = localStorage.getItem("theme");
  if (theme === "light") {
    body.classList.add("light");
    toggle.textContent = "☀️";
  }

  toggle.addEventListener("click", () => {
    body.classList.toggle("light");

    const isLight = body.classList.contains("light");
    toggle.textContent = isLight ? "☀️" : "🌙";
    localStorage.setItem("theme", isLight ? "light" : "dark");
  });
});