const messageButton = document.querySelector("#message-btn");
const storeMessage = document.querySelector("#store-message");

messageButton.addEventListener("click", () => {
  storeMessage.textContent =
    "Gracias por elegir productos naturales y apoyar una alimentación más consciente. En Dietética Deseret queremos acompañarte con calidad, atención cercana y opciones saludables para cada día.";

  storeMessage.classList.toggle("show");

  if (storeMessage.classList.contains("show")) {
    messageButton.textContent = "Ocultar mensaje";
  } else {
    messageButton.textContent = "Mostrar mensaje";
  }
});
