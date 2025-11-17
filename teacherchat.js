// === Mostrar / Ocultar el chat del profesor ===
function toggleTeacherChat() {
  const box = document.getElementById("teacherchatbox");
  box.style.display = (box.style.display === "flex") ? "none" : "flex";
}

// === Enviar mensaje del estudiante ===
function sendTeacherMessage() {
  const input = document.getElementById("teacher-input");
  const content = document.getElementById("teacherchat-content");
  const msg = input.value.trim();

  if (msg === "") return;

  // Mostrar mensaje del estudiante
  content.innerHTML += `<p><strong>Tú:</strong> ${msg}</p>`;
  input.value = "";
  content.scrollTop = content.scrollHeight;

  // Simular envío al profesor
  setTimeout(() => {
    content.innerHTML += `<p><strong>Profesor:</strong> 📬 Tu mensaje ha sido enviado. Te responderé pronto.</p>`;
    content.scrollTop = content.scrollHeight;
  }, 800);
}
