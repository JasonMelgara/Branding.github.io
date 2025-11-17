document.addEventListener("DOMContentLoaded", () => {
  // =======================================================
  // 🧩 CONFIGURACIÓN DEL MODAL Y LOS MÓDULOS
  // =======================================================
  const modulos = document.querySelectorAll(".modulo");
  const modal = document.getElementById("modalModulo");
  const closeBtn = document.querySelector(".close-btn");

  // Elementos del modal
  const titulo = document.getElementById("tituloModulo");
  const textoCorto = document.getElementById("textoCorto");
  const textoLargo = document.getElementById("textoLargo");
  const video = document.querySelector(".video iframe");
  const descargarPdfBtn = document.getElementById("descargarPdfBtn");
  const leerMasBtn = document.getElementById("leerMasBtn");
  const archivoInput = document.getElementById("archivoTarea");
  const archivoNombre = document.getElementById("archivoNombre");
  const agregarArchivoBtn = document.getElementById("agregarArchivoBtn");
  const entregarBtn = document.getElementById("entregarBtn");
  const comentario = document.getElementById("comentario");

  let moduloActivo = null;

  const infoModulos = {
    1: {
      titulo: "Módulo 1: Introducción al Branding",
      corto: "En un mundo donde las decisiones de los consumidores se basan cada vez más en emociones y experiencias, el branding se convierte en el ingrediente secreto del éxito.",
      largo:
        "No se trata solo de un logotipo o colores llamativos, sino de una estrategia integral que define la esencia, personalidad y propósito de tu marca. <br> Aprenderás cómo crear, gestionar y fortalecer tu identidad, conectar con tu público y diferenciarte de la competencia. Desde la identidad visual y el tono de comunicación hasta la experiencia del cliente y la propuesta de valor, cada elemento cuenta para construir una marca sólida y memorable.",
      video: "/vid/IntroduccionBranding.mp4",
      pdf:  "/pdf/Introoduccion al branding.pdf",
    },
    2: {
      titulo: "Módulo 2: Identidad de Marca",
      corto: "En un mundo cada vez más competitivo, las marcas necesitan algo más que un logotipo atractivo para destacar...",
      largo: 
        " En este módulo sobre identidad de marca te guiará en la comprensión y creación de una identidad sólida que refleje los valores, la misión y la personalidad de una organización.",
       video: "/vid/Identidad_marca.mp4",
      pdf: [ "/pdf/Identidad de marca-1.pdf",
      "/pdf/Manual de identidad marca QUESITO.pdf"]
    },
    3: {
      titulo: "Módulo 3: Identidad Visual",
      corto: "En este módulo aprenderás los fundamentos que construyen la imagen visual de una marca....",
      largo:
        " Descubrirás cómo elementos como el logotipo, la paleta de colores, la tipografía y el estilo fotográfico trabajan en conjunto para comunicar personalidad, valores y propósito. A través de ejemplos y conceptos clave, comprenderás cómo crear una identidad visual coherente, profesional y memorable, capaz de fortalecer el reconocimiento y posicionamiento de cualquier marca.",
      video: "/vid/IdentidadVisual.mp4",
      pdf: "/pdf/Identidad Visual.pdf",
    },
    4: {
      titulo: "Módulo 4: Posicionamiento y Estrategia de Marca",
      corto: "En el presente módulo se abordaran elementos esenciales para construir, gestionar y fortalecer una marca en entornos altamente competitivos,...",
      largo:
        " a lo largo del curso el estudiante comprenderá cómo una marca trasciende de un simple diseño visual para convertirse en una promesa de valor, una experiencia y una percepción en la mente del consumidor. Se estudiarán estrategias clave para diferenciar una marca, definir su esencia, comunicar su propósito y posicionarla de manera efectiva en el mercado. ",
      video: "/vid/PosicionamientoMarca.mp4",
      pdf: "/pdf/Posicionamiento de marca.pdf",
    },
  };

  // --- ABRIR MODAL ---
  modulos.forEach((modulo) => {
    modulo.addEventListener("click", () => {
      moduloActivo = parseInt(modulo.dataset.modulo);

      const data = infoModulos[moduloActivo];
      if (!data) return;

      titulo.textContent = data.titulo;
      textoCorto.textContent = data.corto;
      textoLargo.textContent = data.largo;
      video.src = data.video;

      const tituloQuiz = document.querySelector("#quizContainer h3");
      if (tituloQuiz) tituloQuiz.textContent = `Quiz del Módulo ${moduloActivo}`;

      descargarPdfBtn.onclick = () => {
  const archivos = Array.isArray(data.pdf) ? data.pdf : [data.pdf];

  archivos.forEach((archivo, index) => {
    const enlace = document.createElement("a");
    enlace.href = archivo;
    enlace.download = `${data.titulo} - material ${index + 1}.pdf`;
    enlace.click();
  });
};

      modal.style.display = "block";
      iniciarQuiz(moduloActivo); // 🚀 Inicializa el quiz correcto
    });
  });

  // --- CERRAR MODAL ---
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    video.src = "";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
      video.src = "";
    }
  });

  leerMasBtn.addEventListener("click", () => {
    if (textoLargo.style.display === "none") {
      textoLargo.style.display = "block";
      leerMasBtn.textContent = "Leer menos";
    } else {
      textoLargo.style.display = "none";
      leerMasBtn.textContent = "Leer más";
    }
  });

  agregarArchivoBtn.addEventListener("click", () => archivoInput.click());
  archivoInput.addEventListener("change", () => {
    archivoNombre.textContent = archivoInput.files.length
      ? archivoInput.files[0].name
      : "Ningún archivo seleccionado";
  });

 entregarBtn.addEventListener("click", () => {
  const comentarioTexto = comentario.value.trim();

  // Validación de archivo
  if (archivoInput.files.length === 0) {
    alert("Debes agregar un archivo antes de entregar la tarea.");
    return;
  }

  // Obtener el ID del módulo actual correctamente
  const moduloId = moduloActivo ? moduloActivo : 1; // usa el que se abrió
  const entregaKey = `entregado_modulo${moduloId}`;

  // Evitar entregar dos veces el mismo módulo en la misma sesión
  if (sessionStorage.getItem(entregaKey) === "true") {
    alert("⚠️ Ya entregaste la tarea de este módulo en esta sesión.");
    return;
  }

  // Marcar entrega
  sessionStorage.setItem(entregaKey, "true");

  // ✅ Actualizar visualmente el módulo (estrella)
  const moduloBoton = document.querySelector(`.modulo[data-modulo="${moduloId}"]`);
  if (moduloBoton) {
    moduloBoton.innerHTML = "⭐";
    moduloBoton.classList.add("completado");
  }



  // ✅ Incrementar progreso general (25% por módulo)
  let progresoActual = parseInt(sessionStorage.getItem("avanceCurso") || "0", 10);
  progresoActual = Math.min(100, progresoActual + 25);
  sessionStorage.setItem("avanceCurso", progresoActual.toString());

  // Si existe la función global de progreso circular, llámala
  if (typeof window.actualizarProgresoCircular === "function") {
    window.actualizarProgresoCircular(progresoActual);
  }

  // Mensaje de confirmación
  alert(`✅ Tarea entregada correctamente.\nComentario: ${comentarioTexto || "Sin comentarios."}\nProgreso actual del curso: ${progresoActual}%`);

  // Limpiar y cerrar modal
  modal.style.display = "none";
  archivoInput.value = "";
  archivoNombre.textContent = "Ningún archivo seleccionado";
  comentario.value = "";
});

  // Marca visual: cambiar contenido del módulo (si existe) a estrella y añadir clase completado
  try {
    if (moduloActual) {
      moduloActual.innerHTML = "⭐";
      moduloActual.classList.add("completado");
    }

    // También actualizar la vista del mapa de progreso (estrella sobre el nodo correspondiente)
    const nodoCamino = document.querySelector(`.modulo-camino[data-modulo="${moduloId}"]`);
    if (nodoCamino) {
      const estrellaDiv = nodoCamino.querySelector(".estrella-modulo");
      const circuloDiv = nodoCamino.querySelector(".circulo-modulo");
      if (estrellaDiv) estrellaDiv.textContent = "⭐";
      if (circuloDiv) circuloDiv.classList.add("completado");
    }
  } catch (e) {
    // no hacer nada si falla la actualización visual
    console.warn("No se pudo actualizar visualmente el módulo:", e);
  }
});


  // =======================================================
  // 🎯 SISTEMA DE QUIZZES MULTIMÓDULO (UNIFICADO)
  // =======================================================
  function iniciarQuiz(moduloId) {
  // Limpiar cualquier estado previo
  const iniciarQuizBtn = document.getElementById("iniciarQuizBtn");
  const quizContainer = document.getElementById("quizContainer");
  const quizPregunta = document.getElementById("quizPregunta");
  const quizOpciones = document.getElementById("quizOpciones");
  const quizSiguienteBtn = document.getElementById("quizSiguienteBtn");
  const quizResultado = document.getElementById("quizResultado");
  const estrellasDiv = document.getElementById("estrellas");
  const mensajeResultado = document.getElementById("mensajeResultado");

  iniciarQuizBtn.style.display = "block";
  quizContainer.style.display = "none";
  quizResultado.style.display = "none";
  quizPregunta.innerHTML = "";
  quizOpciones.innerHTML = "";
  estrellasDiv.innerHTML = "";
  mensajeResultado.textContent = "";

  // Reemplazar el botón para quitar listeners previos
  const nuevoBoton = iniciarQuizBtn.cloneNode(true);
  iniciarQuizBtn.parentNode.replaceChild(nuevoBoton, iniciarQuizBtn);

  // Banco completo con Verdadero/Falso y Selección Múltiple según tus preguntas
  const bancoPreguntas = {
    1: [
      // V/F
      { texto: "El branding se refiere únicamente al diseño del logotipo de una marca.", opciones: ["Verdadero", "Falso"], correcta: 1 },
      { texto: "El branding busca construir una conexión emocional entre la marca y el consumidor.", opciones: ["Verdadero", "Falso"], correcta: 0 },
      { texto: "Una marca fuerte se crea solo con campañas publicitarias constantes.", opciones: ["Verdadero", "Falso"], correcta: 1 },
      { texto: "El branding ayuda a diferenciar una marca de sus competidores.", opciones: ["Verdadero", "Falso"], correcta: 0 },
      { texto: "La coherencia en la comunicación y la imagen es clave dentro del branding.", opciones: ["Verdadero", "Falso"], correcta: 0 },
      // Selección múltiple (mantengo 5 preguntas tal como las enviaste)
      { texto: "¿Qué es el branding?", opciones: [
          "El proceso de crear y gestionar la identidad y percepción de una marca",
          "El diseño del logotipo y los colores",
          "La estrategia de precios de un producto",
          "Una campaña de redes sociales"
        ], correcta: 0 },
      { texto: "¿Cuál de los siguientes elementos forma parte del branding?", opciones: [
          "Logotipo, valores y tono comunicativo",
          "Precio y punto de venta",
          "Materiales de empaque únicamente",
          "Canales de distribución"
        ], correcta: 0 },
      { texto: "¿Qué función tiene el branding dentro de una empresa?", opciones: [
          "Definir cómo quiere ser percibida por su público",
          "Determinar los precios de los productos",
          "Gestionar solo la parte financiera",
          "Crear productos físicos"
        ], correcta: 0 },
      { texto: "¿Qué logra una marca con un branding coherente y bien aplicado?", opciones: [
          "Generar confianza, reconocimiento y lealtad",
          "Atraer solo nuevos empleados",
          "Reducir costos de producción",
          "Evitar hacer publicidad"
        ], correcta: 0 },
      { texto: "¿Cuál de las siguientes marcas es un ejemplo clásico de branding exitoso?", opciones: [
          "Coca-Cola", "Microsoft Word", "Wikipedia", "Adobe Reader"
        ], correcta: 0 }
    ],

    2: [
      // Verdadero/Falso (según tu lote para módulo 2)
      { texto: "La identidad de marca solo se refiere al logotipo de una empresa.", opciones: ["Verdadero", "Falso"], correcta: 1 },
      { texto: "El tono de comunicación forma parte de los elementos de la identidad de marca.", opciones: ["Verdadero", "Falso"], correcta: 0 },
      { texto: "Una identidad visual coherente ayuda a fortalecer la presencia de la marca.", opciones: ["Verdadero", "Falso"], correcta: 0 },
      { texto: "Los valores y propósito de una marca no influyen en su identidad.", opciones: ["Verdadero", "Falso"], correcta: 1 },
      { texto: "La identidad de marca permite diferenciar una organización dentro del mercado.", opciones: ["Verdadero", "Falso"], correcta: 0 },
      // Selección múltiple
      { texto: "¿Qué elemento NO forma parte de la identidad de marca?", opciones: ["Logotipo", "Paleta de colores", "Precio del producto", "Tipografía"], correcta: 2 },
      { texto: "¿Cuál de los siguientes elementos resume la esencia o promesa de una marca?", opciones: ["Eslogan", "Logotipo", "Nombre comercial", "Colores corporativos"], correcta: 0 },
      { texto: "¿Qué función cumple la identidad de marca en una empresa?", opciones: [
          "Reemplazar la estrategia de marketing",
          "Comunicar los valores y la personalidad de la marca",
          "Diseñar nuevos productos",
          "Incrementar los precios"
        ], correcta: 1 },
      { texto: "¿Por qué es importante mantener coherencia en la identidad visual?", opciones: [
          "Porque facilita la conexión emocional y el reconocimiento",
          "Porque hace que los productos sean más baratos",
          "Porque evita el uso de tipografías",
          "Porque limita la creatividad"
        ], correcta: 0 },
      { texto: "¿Qué empresa se menciona como ejemplo de coherencia visual en la identidad de marca?", opciones: ["Apple", "Coca-Cola", "Nike", "Pepsi"], correcta: 1 }
    ],

    3: [
  // ——— PREGUNTAS DE VERDADERO / FALSO ———
  { texto: "La identidad visual se limita únicamente al logotipo de una marca.", 
    opciones: ["Verdadero", "Falso"], correcta: 1 },

  { texto: "La paleta de colores y la tipografía son elementos esenciales de la identidad visual.", 
    opciones: ["Verdadero", "Falso"], correcta: 0 },

  { texto: "La identidad visual debe mantener coherencia en todos los materiales de comunicación.", 
    opciones: ["Verdadero", "Falso"], correcta: 0 },

  { texto: "Cambiar constantemente los colores y tipografías ayuda a mantener la atención del público.", 
    opciones: ["Verdadero", "Falso"], correcta: 1 },

  { texto: "Una identidad visual coherente ayuda a que la marca sea reconocida fácilmente.", 
    opciones: ["Verdadero", "Falso"], correcta: 0 },

  // ——— PREGUNTAS DE SELECCIÓN MÚLTIPLE ———
  { texto: "¿Qué elemento forma parte de la identidad visual de una marca?", 
    opciones: ["Misión y visión", "Tipografía", "Estrategia de precios", "Segmento de mercado"],
    correcta: 1 },

  { texto: "¿Cuál es el objetivo principal de una identidad visual?",
    opciones: [
      "Aumentar las ventas rápidamente",
      "Representar visualmente la personalidad y valores de la marca",
      "Crear contenido viral en redes sociales",
      "Diseñar campañas publicitarias"
    ],
    correcta: 1 },

  { texto: "¿Qué ocurre cuando una marca no mantiene coherencia visual?",
    opciones: [
      "Mejora su recordación",
      "Genera confusión y pierde reconocimiento",
      "Se vuelve más atractiva",
      "Gana más seguidores"
    ],
    correcta: 1 },

  { texto: "¿Cuál de los siguientes NO forma parte de la identidad visual?",
    opciones: ["Logotipo", "Colores corporativos", "Atención al cliente", "Eslogan gráfico"],
    correcta: 2 },

  { texto: "¿Por qué la coherencia visual es importante en una marca?",
    opciones: [
      "Porque ayuda a mantener una imagen sólida y reconocible",
      "Porque reduce los costos de producción",
      "Porque evita el uso de tipografías distintas",
      "Porque aumenta las ventas automáticamente"
    ],
    correcta: 0 }
],


    4: [
  // ——— PREGUNTAS DE VERDADERO / FALSO ———
  { texto: "El posicionamiento de marca busca definir el lugar que ocupa una marca en la mente del consumidor.",
    opciones: ["Verdadero", "Falso"], correcta: 0 },

  { texto: "El posicionamiento solo depende del logotipo y los colores de una marca.",
    opciones: ["Verdadero", "Falso"], correcta: 1 },

  { texto: "Un buen posicionamiento de marca debe generar una conexión emocional con el consumidor.",
    opciones: ["Verdadero", "Falso"], correcta: 0 },

  { texto: "La estrategia de marca se enfoca únicamente en la publicidad pagada.",
    opciones: ["Verdadero", "Falso"], correcta: 1 },

  { texto: "Tener un posicionamiento claro puede ayudar a aumentar las ventas y la lealtad de los clientes.",
    opciones: ["Verdadero", "Falso"], correcta: 0 },

  // ——— PREGUNTAS DE SELECCIÓN MÚLTIPLE ———
  { texto: "¿Qué representa el posicionamiento de una marca?",
    opciones: [
      "El precio del producto",
      "El lugar que ocupa en la mente del consumidor",
      "El diseño del logotipo",
      "La cantidad de ventas que obtiene"
    ],
    correcta: 1 },

  { texto: "¿Cuál de los siguientes es un ejemplo de posicionamiento de marca?",
    opciones: [
      "Disney: magia y entretenimiento familiar",
      "Nike: colaboraciones con otras marcas",
      "Coca-Cola: respeto al medio ambiente",
      "Starbucks: cobranding con Nike"
    ],
    correcta: 0 },

  { texto: "¿Qué elemento forma parte de una estrategia de marca efectiva?",
    opciones: [
      "Los precios del mercado",
      "Misión, visión y valores",
      "Los canales de distribución física",
      "Las redes sociales de la competencia"
    ],
    correcta: 1 },

  { texto: "¿Qué tipo de estrategia de branding usa Coca-Cola al centrarse en sostenibilidad ambiental?",
    opciones: [
      "Ecobranding",
      "Cobranding",
      "Rebranding",
      "Microbranding"
    ],
    correcta: 0 },

  { texto: "¿Cuál es la diferencia principal entre estrategia y posicionamiento de marca?",
    opciones: [
      "La estrategia es a corto plazo y el posicionamiento es visual.",
      "La estrategia define la dirección; el posicionamiento, cómo se percibe la marca.",
      "El posicionamiento se centra en precios y la estrategia en comunicación.",
      "No existe diferencia entre ambos conceptos."
    ],
    correcta: 1 }
],

  };

  // Estados locales del quiz
  let preguntaActual = 0;
  let respuestasCorrectas = 0;
  const preguntasActuales = bancoPreguntas[moduloId] || [];

  // Nuevo botón ya tiene listeners limpios
  nuevoBoton.addEventListener("click", () => {
    if (!preguntasActuales.length) {
      alert("No hay preguntas para este módulo todavía.");
      return;
    }
    nuevoBoton.style.display = "none";
    quizContainer.style.display = "block";
    quizResultado.style.display = "none";
    preguntaActual = 0;
    respuestasCorrectas = 0;
    mostrarPregunta();
  });

  function mostrarPregunta() {
    const pregunta = preguntasActuales[preguntaActual];
    quizPregunta.innerHTML = `<h4>${pregunta.texto}</h4>`;
    quizOpciones.innerHTML = "";

    pregunta.opciones.forEach((opcion, index) => {
      const btn = document.createElement("button");
      btn.textContent = opcion;
      btn.classList.add("opcion-btn");
      btn.addEventListener("click", () => seleccionarRespuesta(index));
      quizOpciones.appendChild(btn);
    });
  }

  function seleccionarRespuesta(index) {
    const pregunta = preguntasActuales[preguntaActual];
    const botones = document.querySelectorAll(".opcion-btn");
    botones.forEach((btn, i) => {
      btn.disabled = true;
      if (i === pregunta.correcta) btn.classList.add("correcta");
      if (i === index && i !== pregunta.correcta) btn.classList.add("incorrecta");
    });
    if (index === pregunta.correcta) respuestasCorrectas++;
  }

  // siguiente
  quizSiguienteBtn.onclick = () => {
    preguntaActual++;
    if (preguntaActual < preguntasActuales.length) {
      mostrarPregunta();
    } else {
      mostrarResultado();
    }
  };

  function mostrarResultado() {
    quizContainer.style.display = "none";
    quizResultado.style.display = "block";
    const total = preguntasActuales.length;
    const porcentaje = (respuestasCorrectas / total) * 100;
    let estrellas = 0;
    if (porcentaje === 100) estrellas = 3;
    else if (porcentaje >= 70) estrellas = 2;
    else if (porcentaje >= 40) estrellas = 1;

    estrellasDiv.innerHTML = "⭐".repeat(estrellas) || "❌";
    mensajeResultado.textContent = `Respondiste correctamente ${respuestasCorrectas} de ${total}.`;

    // guardar progreso en sesión (no persiste después de refresh)
    let progreso = JSON.parse(sessionStorage.getItem("progresoCurso")) || {};
    progreso[`modulo${moduloId}`] = { completado: true, puntuacion: estrellas };
    sessionStorage.setItem("progresoCurso", JSON.stringify(progreso));
    actualizarMapaProgreso(); // función ya presente en tu archivo
  }
}


  function actualizarMapaProgreso() {
    const progreso = JSON.parse(sessionStorage.getItem("progresoCurso")) || {};
    Object.keys(progreso).forEach((moduloKey) => {
      const num = moduloKey.replace("modulo", "");
      const data = progreso[moduloKey];
      const nodo = document.querySelector(`.modulo-camino[data-modulo="${num}"]`);
      if (nodo) {
        nodo.querySelector(".estrella-modulo").textContent = "⭐".repeat(data.puntuacion);
      }
    });
  }

  window.addEventListener("load", actualizarMapaProgreso);
setTimeout(() => {
  const nodosMapa = document.querySelectorAll(".modulo-camino");

  nodosMapa.forEach(item => {
    item.addEventListener("click", () => {
      const moduloId = item.dataset.modulo;

      // Buscar el módulo real del sistema superior
      const moduloReal = document.querySelector(`.modulo[data-modulo="${moduloId}"]`);

      if (!moduloReal) return;

      const completado = moduloReal.classList.contains("completado");

      // Si el módulo ya está completado → preguntar si desea repetir
      if (completado) {
        const confirmar = confirm(
          `⭐ Ya completaste este módulo.\n\n¿Quieres intentar el quiz de nuevo?`
        );
        if (!confirmar) return;
      }

      // ✨ Parpadeo del módulo real
      moduloReal.classList.add("highlight-modulo");
      setTimeout(() => moduloReal.classList.remove("highlight-modulo"), 1200);

      // Abrir automáticamente el modal del módulo real
      moduloReal.click();

      // Scroll hacia el inicio del modal
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 300);
    });
  });

}, 300);


