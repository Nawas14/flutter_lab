const btnInicio = document.getElementById("btnInicio");
const btnMensaje = document.getElementById("btnMensaje");

btnInicio.addEventListener("click", () => {
  window.scrollTo({
    top: 600,
    behavior: "smooth"
  });
});

btnMensaje.addEventListener("click", () => {
  alert("¡Bienvenido al aprendizaje de Flutter 🚀!");
});