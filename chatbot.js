// 🔹 Muestra u oculta el chat
function toggleChat() {
  const chatbox = document.getElementById("chatbox");
  chatbox.style.display = (chatbox.style.display === "flex") ? "none" : "flex";
}

// 🔹 Envía el mensaje del usuario y muestra la respuesta
function sendMessage() {
  const input = document.getElementById("user-input");
  const chatContent = document.getElementById("chat-content");
  const userMessage = input.value.trim();

  if (userMessage === "") return;

  // Mostrar mensaje del usuario
  chatContent.innerHTML += `<p><strong>Tú:</strong> ${userMessage}</p>`;

  // Obtener respuesta del bot
  const response = getBotResponse(userMessage);
  chatContent.innerHTML += `<p><strong>Bot:</strong> ${response}</p>`;

  input.value = "";
  chatContent.scrollTop = chatContent.scrollHeight;
}

// 🔹 Limpia el texto eliminando acentos, signos y mayúsculas
function limpiarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD") // separa letras de tildes
    .replace(/[\u0300-\u036f¿?¡!]/g, ""); // elimina acentos y signos
}

// 🔹 Define las respuestas del bot
function getBotResponse(message) {
  const msg = limpiarTexto(message);

  // ✳️ Tus preguntas personalizadas
  if (msg.includes("que significa branding")) 
    return "Es el proceso de construir y gestionar la identidad de una marca.";
  if (msg.includes("por que es importante el branding")) 
    return "Porque ayuda a que tu marca sea reconocida, recordada y valorada.";
  if (msg.includes("cuantos modulos tiene el curso")) 
    return "Tiene cinco módulos principales.";
  if (msg.includes("cuanto dura el curso")) 
    return "Aproximadamente 5 horas, pero puedes hacerlo a tu ritmo.";
  if (msg.includes("necesito experiencia previa")) 
    return "No, el curso comienza desde lo básico.";
  if (msg.includes("que aprendere aqui")) 
    return "Aprenderás a crear, fortalecer y posicionar tu marca.";
  if (msg.includes("que es la identidad de marca")) 
    return "Es la personalidad, valores y voz que definen tu marca.";
  if (msg.includes("que es la identidad visual")) 
    return "Son los elementos gráficos que representan tu marca: logo, colores y tipografía.";
  if (msg.includes("hola")) 
    return "¡Hola! ¿En qué puedo ayudarte hoy?";
  if (msg.includes("adios")) 
    return "¡Hasta luego! Que tengas un buen día.";

  // 🔸 Respuesta por defecto
  return "Lo siento, no entiendo esa pregunta todavía 😅";
}

// INICIO DE SESION Y REGISTRO


// Abre el modal al hacer clic en "Comenzar"
const botonComenzar = document.querySelector('.hero-texto button');
const modal = document.getElementById('registroModal');
const formRegistro = document.getElementById('formRegistro');

botonComenzar.addEventListener('click', (e) => {
  e.preventDefault(); // Evita que redireccione
  modal.style.display = 'flex';
});

// Cierra el modal
function cerrarModal() {
  modal.style.display = 'none';
}

// Cierra si se hace clic fuera del contenido
window.onclick = function(e) {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
}

// Envía el formulario y redirige al curso
formRegistro.addEventListener('submit', function(e) {
  e.preventDefault();
  alert('¡Registro completado con éxito!');
  modal.style.display = 'none';
  window.location.href = 'cursoPrincipal.html'; 
});