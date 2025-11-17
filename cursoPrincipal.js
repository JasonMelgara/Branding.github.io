document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("contenidoCurso");

  contenedor.innerHTML = `

  <!-- HEADER DEL CURSO  -->
<header class="curso-header">
  <div class="curso-header-left">
    <button class="btn-back" id="btnVolverCursos">← Volver a Cursos</button>
  </div>

  <div class="curso-header-center">
    <div class="progress-circle-wrapper" id="progressCircleWrapper" role="img" aria-label="Progreso del curso">
      <!-- SVG circular -->
      <svg class="progress-circle" width="110" height="110" viewBox="0 0 110 110">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#e0b47a"/>
            <stop offset="100%" stop-color="#ffd98e"/>
          </linearGradient>
        </defs>
        <circle class="circle-bg" cx="55" cy="55" r="50" stroke-width="8" fill="none"/>
        <circle class="circle-fill" cx="55" cy="55" r="50" stroke-width="8" fill="none" stroke="url(#grad)" stroke-linecap="round" transform="rotate(-90 55 55)"/>
        <text class="circle-text" x="55" y="60" text-anchor="middle">0%</text>
      </svg>
      <div class="progress-label">Progreso del curso</div>
    </div>
  </div>

  <div class="curso-header-right">
    <!-- espacio para futuros botones/estadísticas -->
  </div>
</header>


    <section class="bienvenida">
      <h1>¡Bienvenido al curso de Branding!</h1>
    </section>

   <section class="slider">
  <div class="slides">
    <img src="/img/curso1.jpg" alt="Imagen 1">
    <img src="/img/curso2.jpg" alt="Imagen 2">
    <img src="/img/curso3.jpg" alt="Imagen 3">
  </div>

  <!-- Indicadores debajo del slider -->
  <div class="slider-dots"></div>
</section>

<section class= "info-block">
    <section class="descripcion">
      <h2>Descripción</h2>
      <p>Este curso virtual de Branding, impartido por el restaurante El Quesito, está diseñado para guiarte en la construcción de una marca auténtica, memorable y con propósito. A lo largo del contenido aprenderás que una marca va mucho más allá de un logotipo: es una experiencia, una historia y una emoción que conectan con las personas. <br>
      El programa está pensado para estudiantes, emprendedores y creadores que desean comprender cómo se desarrolla una marca desde cero, cómo se gestiona correctamente y qué se necesita para lograr que sobresalga en un mercado competitivo. Cada módulo combina teoría, práctica y ejemplos reales para que puedas aplicar los conceptos directamente a tu propio proyecto.</p>
      <hr>
    </section>
    
    <section class="aprendizajes">
  <h2>Aprendizajes esperados</h2>
  <p>
    Al finalizar este curso serás capaz de:
    <br><br>
    • Comprender qué es el branding y por qué es esencial para construir una marca sólida.<br>
    • Definir la identidad de marca: propósito, valores, personalidad y voz comunicativa.<br>
    • Diseñar una identidad visual coherente mediante colores, tipografías y elementos gráficos.<br>
    • Aplicar estrategias de posicionamiento que permitan diferenciar tu marca en el mercado.<br>
    • Integrar todos los elementos en una estrategia de marca consistente y con visión a futuro.<br>
    • Desarrollar una marca capaz de generar conexión emocional y reconocimiento en su público objetivo.
  </p>
  <hr>
</section>

    <section class="resumen">
  <h2>Resumen del curso</h2>
  <p>
    Este curso de branding te acompañará paso a paso en la creación y desarrollo de una marca con identidad, coherencia y propósito. 
    A través de cinco módulos fundamentales, explorarás desde los conceptos esenciales del branding, hasta la construcción de una 
    identidad visual sólida y la definición de un posicionamiento efectivo en el mercado. Finalmente, integrarás todos estos elementos 
    en una estrategia de marca clara y estructurada. 
    <br><br>
    El objetivo es que puedas comprender cómo se construye una marca memorable y aplicar estos conocimientos en proyectos personales, 
    emprendimientos o iniciativas profesionales. Cada módulo está diseñado con materiales didácticos, actividades prácticas, videos y 
    un quiz para reforzar lo aprendido.
  </p>
  <hr>
</section>

    <section class="impartidores">
      <h2>Personal</h2>
      <div class="impartidores-grid">
        ${crearTarjeta("Hanny Yulieshka", "Blandón Valdivia", "Diseñadora Gráfica", "Módulo 1", "/img/FotoHanny.jpg")}
        ${crearTarjeta("Ana Raquel", "Iglesias Santos", "Diseñadora Gráfica", "Módulo 2", "/img/Foto_Ana.png")}
        ${crearTarjeta("Alejandra Marcela", "Hernández Aguilar", "Diseñadora Gráfica", "Módulo 3", "/img/FotoAlejandra.jpg")}
         ${crearTarjeta("Laura Francela", "Torrez Peralta", "Diseñadora Gráfica", "Módulo 4", "/img/FotoLaura.jpg")}
      </div>
    </section>
    </section>

    <section class="modulos-curso">
  <h2>Módulos del curso</h2>
  <div class="progress-container">
    <div class="progress-line"></div>
    
    <div class="modulo active" data-modulo="1">1</div>
    <div class="modulo" data-modulo="2">2</div>
    <div class="modulo" data-modulo="3">3</div>
    <div class="modulo" data-modulo="4">4</div>
  </div>
  <!-- Ventana emergente (modal) de Módulo -->
<div id="modalModulo" class="modal">
  <div class="modal-content">
    <span class="close-btn">&times;</span>
    <h2 id="tituloModulo">Módulo 1</h2>

    <div class="descripcion">
      <p id="textoCorto">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis at est id leo luctus tincidunt...
      </p>
      <p id="textoLargo" style="display:none;">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod, turpis at hendrerit gravida,
        justo nulla fermentum felis, at blandit odio risus non neque. Cras ut eros at nisl suscipit dapibus.
        Suspendisse eu felis nec justo egestas dictum. Sed porttitor, justo vel luctus elementum, mi felis
        facilisis ante, id sodales eros magna eget velit.
      </p>
      <button id="leerMasBtn">Leer más</button>
    </div>

    <div class="video">
      <iframe width="100%" height="315"
        src="https://www.youtube.com/embed/dQw4w9WgXcQ"
        title="Clase del módulo" frameborder="0"
        allowfullscreen></iframe>
    </div>

    <div class="descargar-pdf">
      <button id="descargarPdfBtn">Descargar PDF (Material didáctico)</button>
    </div>

    <!-- QUIZ DEL MÓDULO -->

<div class="quiz-container" id="quizContainer" style="display:none;">
  <h3>Quiz del Módulo 1</h3>
  <div id="quizPregunta"></div>
  <div id="quizOpciones"></div>
  <button id="quizSiguienteBtn">Siguiente</button>
</div>

<!-- BOTÓN PARA MOSTRAR EL QUIZ -->
<div class="quiz-start">
  <button id="iniciarQuizBtn">Iniciar Quiz</button>
</div>

<!-- RESULTADO DEL QUIZ -->
<div class="quiz-result" id="quizResultado" style="display:none;">
  <h3>Resultado del Quiz</h3>
  <div id="estrellas"></div>
  <p id="mensajeResultado"></p>
</div>


    <div class="subir-tarea">
  <h3>Subir tarea</h3>
  <input type="file" id="archivoTarea" accept=".pdf,.doc,.docx" style="display:none;">
  <button id="agregarArchivoBtn">Agregar archivo</button>
  <p id="archivoNombre">Ningún archivo seleccionado</p>

  <!--  Nuevo campo de comentario -->

  <div class="comentario-tarea">
    <label for="comentario">Comentario (opcional):</label>
    <textarea id="comentario" rows="3" placeholder="Agrega una nota o comentario sobre tu tarea..."></textarea>
  </div>

  <button id="entregarBtn">Entregar tarea</button>
</div>
  </div>
</div>
</section>

<section class="mapa-progreso">
  <h2>Progreso del Quiz</h2>
  <div class="camino">
    <div class="modulo-camino" data-modulo="1">
      <div class="estrella-modulo"></div>
      <div class="circulo-modulo">1</div>
      <p>Introducción al Branding</p>
    </div>
    <div class="modulo-camino" data-modulo="2">
      <div class="estrella-modulo"></div>
      <div class="circulo-modulo">2</div>
      <p>Identidad de marca</p>
    </div>
    <div class="modulo-camino" data-modulo="3">
      <div class="estrella-modulo"></div>
      <div class="circulo-modulo">3</div>
      <p>Identidad Visual</p>
    </div>
    <div class="modulo-camino" data-modulo="4">
      <div class="estrella-modulo"></div>
      <div class="circulo-modulo">4</div>
      <p>Posicionamiento y Estrategia de Marca</p>
    </div>
  </div>
</section>

  `;

  iniciarSlider();
});

/* ===== INICIALIZAR CÍRCULO DE PROGRESO ===== */
function inicializarProgresoCurso() {
  // Valor inicial: si no existe, 0
  let avance = parseInt(sessionStorage.getItem("avanceCurso") || "0", 10);
  actualizarProgresoCircular(avance);

  // Botón volver (ajusta la ruta si tu archivo se llama distinto)
  const btnVolver = document.getElementById("btnVolverCursos");
  if (btnVolver) {
    btnVolver.addEventListener("click", () => {
      // si tu página de "Cursos" es index.html o similar cambia la ruta
      window.location.href = "/html/curso.html";
    });
  }

  // Hacer el círculo "clickeable" para ver detalle (opcional)
  const wrapper = document.getElementById("progressCircleWrapper");
  if (wrapper) {
    wrapper.addEventListener("click", () => {
      const avanceNow = parseInt(sessionStorage.getItem("avanceCurso") || "0", 10);
      alert(`Progreso del curso: ${avanceNow}%`);
    });
  }
}

/**
 * actualiza el círculo SVG al % recibido (0..100)
 * animación suave
 */
function actualizarProgresoCircular(percent) {
  percent = Math.max(0, Math.min(100, Number(percent)));
  sessionStorage.setItem("avanceCurso", String(percent));

  const svg = document.querySelector(".progress-circle");
  const fill = svg?.querySelector(".circle-fill");
  const text = svg?.querySelector(".circle-text");
  const wrapper = document.getElementById("progressCircleWrapper");

  const circumference = 2 * Math.PI * 50; // r = 50
  const offset = circumference - (percent / 100) * circumference;

  if (fill) fill.style.strokeDashoffset = offset.toString();
  if (text) text.textContent = `${percent}%`;

  // clase visual cuando completado
  if (percent >= 100) {
    wrapper?.classList.add("progress-completo");
  } else {
    wrapper?.classList.remove("progress-completo");
  }
}

// Llamar a la inicialización al cargar la página
document.addEventListener("DOMContentLoaded", inicializarProgresoCurso);


// 🔹 Función para crear las tarjetas
function crearTarjeta(nombre, apellido, profesion, departamento, imagen) {
  return `
    <div class="card">
      <img src="${imagen}" alt="${nombre}">
      <h3>${nombre} ${apellido}</h3>
      <p>${profesion}</p>
      <p><em>${departamento}</em></p>
    </div>
  `;
}

// 🔹 Slider automático
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelector(".slides");
  const total = slides.children.length;
  let index = 0;

  // Crear puntos dinámicamente
  const dotsContainer = document.querySelector(".slider-dots");
  for (let i = 0; i < total; i++) {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    dotsContainer.appendChild(dot);

    // Evento clic en cada punto
    dot.addEventListener("click", () => {
      index = i;
      updateSlider();
    });
  }

  const dots = document.querySelectorAll(".dot");

  function updateSlider() {
    slides.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
  }

  // Deslizar automáticamente cada 5 segundos
  setInterval(() => {
    index = (index + 1) % total;
    updateSlider();
  }, 5000);
});

/* ===== Ajuste automático del espacio para el header fijo ===== */

(function() {
  function ajustarHeaderYContenido() {
    const header = document.querySelector('.curso-header');
    if (!header) return;

    // mide la altura real del header
    const headerHeight = header.offsetHeight || 76;

    // exporta variable CSS para usar en estilos
    document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);

    // aplica padding-top al body por seguridad (evita "overlap" si otros selectores tienen prioridad)
    // añadimos 8px extra de separación por estética (ajustable)
    const extra = 18; // modifica si quieres más/menos espacio
    document.body.style.paddingTop = `${headerHeight + extra}px`;

    // también añade clase a #contenidoCurso si existe (no es imprescindible pero útil)
    const contenido = document.getElementById('contenidoCurso') || document.querySelector('main') || document.querySelector('.info-block');
    if (contenido && !contenido.classList.contains('content-offset')) {
      contenido.classList.add('content-offset');
    }

    // asegurar top=0 para el header
    header.style.top = '0px';
  }

  // ejecutar al cargar y al cambiar tamaño
  window.addEventListener('load', ajustarHeaderYContenido);
  window.addEventListener('resize', () => setTimeout(ajustarHeaderYContenido, 120));

  // Ejecutar también un pequeño reintento después de 80ms para cuando el DOM sea dinámico
  setTimeout(ajustarHeaderYContenido, 80);
})();





