
"use strict";

/* ==========================================
   FIESTA DE AÑO NUEVO 2027
   DIONEL ALFARO 125 OFICIAL
========================================== */

/* ---------- UTILIDADES ---------- */

const $ = (id) => document.getElementById(id);

function mostrarAviso(mensaje) {
  const aviso = $("siteToast");
  if (!aviso) return;

  aviso.textContent = mensaje;
  aviso.classList.add("show");

  clearTimeout(mostrarAviso.temporizador);
  mostrarAviso.temporizador = setTimeout(() => {
    aviso.classList.remove("show");
  }, 3200);
}

function numeroAleatorio(maximo) {
  return Math.floor(Math.random() * maximo);
}

function elegirAleatorio(lista) {
  return lista[numeroAleatorio(lista.length)];
}

/* ---------- MENÚ PARA CELULARES ---------- */

const menuToggle = $("menuToggle");
const mainNav = $("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const abierto = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(abierto));
    menuToggle.setAttribute(
      "aria-label",
      abierto ? "Cerrar menú" : "Abrir menú"
    );
    menuToggle.textContent = abierto ? "✕" : "☰";
  });

  mainNav.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
      menuToggle.textContent = "☰";
    });
  });
}

/* ---------- CUENTA REGRESIVA ---------- */

// La cuenta regresiva utiliza la hora local de la computadora.
const fechaObjetivo = new Date(2027, 0, 1, 0, 0, 0);

function actualizarCuentaRegresiva() {
  const ahora = new Date();
  const diferencia = fechaObjetivo.getTime() - ahora.getTime();

  if (diferencia <= 0) {
    $("days").textContent = "000";
    $("hours").textContent = "00";
    $("minutes").textContent = "00";
    $("seconds").textContent = "00";

    $("countdownTitle").textContent =
      "¡FELIZ AÑO NUEVO 2027!";

    return;
  }

  const segundosTotales = Math.floor(diferencia / 1000);
  const dias = Math.floor(segundosTotales / 86400);
  const horas = Math.floor((segundosTotales % 86400) / 3600);
  const minutos = Math.floor((segundosTotales % 3600) / 60);
  const segundos = segundosTotales % 60;

  $("days").textContent = String(dias).padStart(3, "0");
  $("hours").textContent = String(horas).padStart(2, "0");
  $("minutes").textContent = String(minutos).padStart(2, "0");
  $("seconds").textContent = String(segundos).padStart(2, "0");
}

actualizarCuentaRegresiva();
setInterval(actualizarCuentaRegresiva, 1000);

/* ---------- AÑO DEL PIE DE PÁGINA ---------- */

$("currentYear").textContent = String(new Date().getFullYear());

/* ---------- MENSAJE DE DESPEDIDA ---------- */

const mensajesDespedida = [
  "Gracias, 2026, por cada experiencia, por las personas que llegaron a nuestra vida y por las enseñanzas que nos ayudaron a crecer. Nos despedimos con gratitud y recibimos el nuevo año con esperanza. ¡Hasta siempre!",
  "Que se queden los recuerdos bonitos, que las tristezas se conviertan en aprendizaje y que los nuevos sueños encuentren el valor para hacerse realidad. ¡Gracias por todo, 2026!",
  "Cerramos un capítulo lleno de historias. Algunas nos hicieron reír, otras nos enseñaron a ser fuertes, pero todas forman parte de nuestro camino. ¡Bienvenido sea el nuevo comienzo!"
];

$("farewellBtn").addEventListener("click", () => {
  $("farewellResult").textContent = elegirAleatorio(mensajesDespedida);
});

/* ---------- BRINDIS DE AÑO NUEVO ---------- */

const mensajesBrindis = [
  "🥂 ¡Brindemos por la salud, el amor y la unión de nuestras familias!",
  "✨ Que nunca falten el pan en la mesa, la paz en el hogar y la alegría en el corazón.",
  "🎉 Por los sueños que vamos a cumplir y las aventuras que nos esperan. ¡Salud!",
  "💛 Que el 2027 nos regale más abrazos, más motivos para sonreír y mucha esperanza."
];

$("toastBtn").addEventListener("click", () => {
  $("toastMessage").textContent = elegirAleatorio(mensajesBrindis);
  lanzarFuegos(90);
  mostrarAviso("¡Salud por un maravilloso 2027! 🥂");
});

/* ---------- RULETA DE RETOS ---------- */

const retos = [
  "Dale un abrazo a alguien que quieras mucho. 🤗",
  "Di tres cosas por las que estás agradecido. 💛",
  "Dedica una palabra bonita a la persona que está a tu lado. 🌟",
  "Cuenta tu recuerdo favorito del año que termina. 📸",
  "Baila durante 15 segundos tu canción favorita. 💃",
  "Haz una promesa positiva para el nuevo año. 🌱",
  "Sonríe y desea un feliz año a todos los presentes. 🎉",
  "Menciona una meta que quieras cumplir en 2027. 🎯",
  "Envía un mensaje de cariño a alguien que extrañas. 💌",
  "Haz una foto divertida con tus amigos o tu familia. 📷",
  "Cuenta un chiste para hacer reír a todos. 😂",
  "Agradece a alguien por algo bonito que hizo por ti. 🙌",
  "Di una cualidad positiva de ti mismo. ⭐",
  "Propón una actividad para compartir más en familia. 👨‍👩‍👧‍👦"
];

$("rouletteBtn").addEventListener("click", () => {
  $("rouletteResult").textContent = elegirAleatorio(retos);
  lanzarFuegos(18);
});

/* ---------- ADIVINANZAS ---------- */

const adivinanzas = [
  {
    pregunta: "¿Qué llega cada año, pero nunca se queda para siempre?",
    respuesta: "¡El Año Nuevo! Cada año llega una nueva oportunidad."
  },
  {
    pregunta: "¿Qué puedes regalar sin comprarlo y hacer feliz a alguien?",
    respuesta: "¡Una sonrisa, un abrazo o una palabra amable!"
  },
  {
    pregunta: "Cuanto más lo compartes, más alegría puede producir. ¿Qué es?",
    respuesta: "¡El cariño y la felicidad!"
  },
  {
    pregunta: "No se puede tocar, pero puede llenar de luz nuestros días. ¿Qué es?",
    respuesta: "¡La esperanza!"
  },
  {
    pregunta: "¿Qué empieza con cada nuevo año y se construye día a día?",
    respuesta: "¡Una nueva historia!"
  },
  {
    pregunta: "¿Qué puedes hacer hoy que te ayude a tener un mejor mañana?",
    respuesta: "¡Dar un pequeño paso hacia una meta o ayudar a alguien!"
  }
];

let indiceAdivinanza = 0;

function mostrarAdivinanza() {
  $("riddleQuestion").textContent =
    adivinanzas[indiceAdivinanza].pregunta;

  $("riddleAnswer").textContent = "";
  $("riddleAnswerBtn").textContent = "Ver respuesta";
}

$("riddleAnswerBtn").addEventListener("click", () => {
  const respuesta = $("riddleAnswer");

  if (respuesta.textContent) {
    respuesta.textContent = "";
    $("riddleAnswerBtn").textContent = "Ver respuesta";
  } else {
    respuesta.textContent = adivinanzas[indiceAdivinanza].respuesta;
    $("riddleAnswerBtn").textContent = "Ocultar respuesta";
  }
});

$("nextRiddleBtn").addEventListener("click", () => {
  indiceAdivinanza = (indiceAdivinanza + 1) % adivinanzas.length;
  mostrarAdivinanza();
});

/* ---------- MENSAJES BONITOS ---------- */

const deseosAleatorios = [
  "Que la salud, la paz y el amor acompañen cada día de tu nuevo año. 💛",
  "Que tus sueños sean más grandes que tus miedos y tus acciones más fuertes que tus dudas. ✨",
  "Que tu hogar se llene de risas, abrazos sinceros y momentos inolvidables. 🏡",
  "Que el 2027 traiga nuevas oportunidades y la valentía para aprovecharlas. 🌱",
  "Que nunca te falte una razón para agradecer y una ilusión para continuar. 🙏",
  "Que la amistad verdadera, el cariño y la solidaridad te acompañen siempre. 🤝",
  "Que cada día del nuevo año sea una oportunidad para aprender, crecer y ser feliz. 🌟",
  "Que tus esfuerzos den frutos y que encuentres alegría también en las pequeñas cosas. 🎯",
  "Que en tu mesa haya alimento, en tu hogar unión y en tu corazón esperanza. 🥂",
  "Que este año te acerque a las personas que amas y a los sueños que deseas cumplir. 💝"
];

$("randomWishBtn").addEventListener("click", () => {
  $("randomWish").textContent = elegirAleatorio(deseosAleatorios);
});

/* ---------- TRIVIA ---------- */

const preguntasTrivia = [
  {
    pregunta: "¿Cuántos meses tiene un año?",
    opciones: ["10 meses", "12 meses", "15 meses"],
    correcta: 1
  },
  {
    pregunta: "¿Qué día comienza el año nuevo del calendario gregoriano?",
    opciones: ["1 de enero", "1 de marzo", "25 de diciembre"],
    correcta: 0
  },
  {
    pregunta: "¿Cuál de estas acciones es un buen deseo para el año nuevo?",
    opciones: [
      "Dejar de ayudar",
      "Compartir y agradecer",
      "Discutir con todos"
    ],
    correcta: 1
  },
  {
    pregunta: "¿Cuántos días tiene una semana?",
    opciones: ["5 días", "6 días", "7 días"],
    correcta: 2
  },
  {
    pregunta: "¿Qué simboliza un abrazo sincero?",
    opciones: ["Cariño y cercanía", "Enojo", "Despedida obligatoria"],
    correcta: 0
  },
  {
    pregunta: "¿Qué ayuda a alcanzar una meta?",
    opciones: ["Nunca intentarlo", "Planificar y perseverar", "Esperar sin actuar"],
    correcta: 1
  }
];

let indiceTrivia = 0;
let puntajeTrivia = 0;
let triviaRespondida = false;

function dibujarTrivia() {
  const pregunta = preguntasTrivia[indiceTrivia];

  $("triviaQuestion").textContent = pregunta.pregunta;
  $("triviaResult").textContent = "";
  triviaRespondida = false;

  const contenedor = $("triviaOptions");
  contenedor.replaceChildren();

  pregunta.opciones.forEach((opcion, indice) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "trivia-option";
    boton.textContent = opcion;

    boton.addEventListener("click", () => responderTrivia(indice));

    contenedor.appendChild(boton);
  });

  $("triviaScore").textContent = String(puntajeTrivia);
}

function responderTrivia(indiceSeleccionado) {
  if (triviaRespondida) return;

  triviaRespondida = true;

  const correcta = preguntasTrivia[indiceTrivia].correcta;
  const botones = $("triviaOptions").querySelectorAll("button");

  botones.forEach((boton, indice) => {
    boton.disabled = true;

    if (indice === correcta) {
      boton.style.borderColor = "#54d6c7";
      boton.style.background = "rgba(84, 214, 199, 0.14)";
    }

    if (indice === indiceSeleccionado && indice !== correcta) {
      boton.style.borderColor = "#ff8d8d";
    }
  });

  if (indiceSeleccionado === correcta) {
    puntajeTrivia++;
    $("triviaResult").textContent = "¡Correcto! Muy bien. 🎉";
  } else {
    $("triviaResult").textContent =
      "¡Casi! La respuesta correcta era: " +
      preguntasTrivia[indiceTrivia].opciones[correcta] + ".";
  }

  $("triviaScore").textContent = String(puntajeTrivia);
}

$("nextTriviaBtn").addEventListener("click", () => {
  indiceTrivia++;

  if (indiceTrivia >= preguntasTrivia.length) {
    indiceTrivia = 0;
    puntajeTrivia = 0;
    mostrarAviso("¡Comienza una nueva ronda de trivia!");
  }

  dibujarTrivia();
});

dibujarTrivia();

/* ---------- REGALO SORPRESA ---------- */

const regalos = [
  "🎁 Tu regalo es esperanza: nunca dejes de creer en tus sueños.",
  "💛 Tu regalo es cariño: recuerda que mereces amor y respeto.",
  "🌟 Tu regalo es una nueva oportunidad para aprender y crecer.",
  "🥂 Tu regalo es alegría: busca momentos bonitos incluso en los días difíciles.",
  "🌱 Tu regalo es un nuevo comienzo: cada pequeño paso cuenta.",
  "🤗 Tu regalo es un abrazo virtual. ¡Que nunca te falte compañía!",
  "✨ Tu regalo es un deseo: que el 2027 venga cargado de bendiciones.",
  "🎉 Tu regalo es una sonrisa. ¡Compártela con alguien hoy!"
];

$("giftBtn").addEventListener("click", () => {
  $("giftResult").textContent = elegirAleatorio(regalos);
  $("giftBtn").textContent = "🎉";
  lanzarFuegos(35);
});

/* ---------- PREGUNTAS PARA LA FAMILIA ---------- */

const preguntasFamilia = [
  "¿Cuál fue uno de tus momentos favoritos del año?",
  "¿Qué persona te ayudó mucho durante este año?",
  "¿Qué te gustaría aprender o mejorar en 2027?",
  "¿Qué recuerdo familiar te hace sonreír?",
  "¿A quién quisieras agradecer antes de comenzar el nuevo año?",
  "¿Qué actividad te gustaría compartir más con tu familia?",
  "¿Cuál es un sueño que deseas cumplir este año?",
  "¿Qué consejo bonito le darías a tu familia para el 2027?",
  "¿Qué cosa sencilla te hace sentir agradecido?",
  "¿Qué tradición te gustaría mantener el próximo año?"
];

$("familyQuestionBtn").addEventListener("click", () => {
  $("familyQuestion").textContent = elegirAleatorio(preguntasFamilia);
});

/* ---------- FORMULARIO DE DESEOS ---------- */

let ultimoDeseo = null;

$("wishForm").addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombre = $("wishName").value.trim();
  const deseo = $("wishText").value.trim();

  if (!nombre || !deseo) {
    mostrarAviso("Completa tu nombre y tu deseo, por favor.");
    return;
  }

  ultimoDeseo = {
    nombre,
    deseo,
    fecha: new Date().toLocaleDateString("es-BO")
  };

  $("wishOutputTitle").textContent = "Un deseo de " + nombre;
  $("wishOutputText").textContent = deseo;
  $("wishOutput").hidden = false;

  $("wishOutput").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  mostrarAviso("¡Tu deseo para 2027 está listo! ✨");
});

function obtenerTextoDeseo() {
  if (!ultimoDeseo) return "";

  return [
    "MI DESEO PARA EL AÑO NUEVO 2027",
    "",
    "Nombre: " + ultimoDeseo.nombre,
    "Fecha: " + ultimoDeseo.fecha,
    "",
    ultimoDeseo.deseo,
    "",
    "¡Feliz Año Nuevo 2027!",
    "Saludos de Dionel Alfaro 125 Oficial."
  ].join("\n");
}

/* Guardar deseo en un archivo de texto */

$("downloadWishBtn").addEventListener("click", () => {
  if (!ultimoDeseo) return;

  const archivo = new Blob(
    [obtenerTextoDeseo()],
    { type: "text/plain;charset=utf-8" }
  );

  const url = URL.createObjectURL(archivo);
  const enlace = document.createElement("a");

  enlace.href = url;
  enlace.download = "Mi_Deseo_Ano_Nuevo_2027.txt";

  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();

  URL.revokeObjectURL(url);

  mostrarAviso("Tu deseo se ha preparado para guardar. 📄");
});

/* Compartir deseo */

$("shareWishBtn").addEventListener("click", async () => {
  if (!ultimoDeseo) return;

  const texto = obtenerTextoDeseo();

  if (navigator.share) {
    try {
      await navigator.share({
        title: "Mi deseo para el 2027",
        text: texto
      });
    } catch (error) {
      if (error.name !== "AbortError") {
        copiarTexto(texto);
      }
    }
  } else {
    await copiarTexto(texto);
  }
});

/* ---------- COMPARTIR SALUDOS DE DIONEL ---------- */

const textoSaludos =
  "🎆 ¡Feliz Año Nuevo 2027! 🎆\n\n" +
  "Que este nuevo año llegue cargado de salud, amor, alegría, " +
  "prosperidad y muchas bendiciones para ti y toda tu familia.\n\n" +
  "Que nunca falten los motivos para sonreír, los sueños por cumplir " +
  "y la esperanza para seguir adelante.\n\n" +
  "Gracias por acompañarnos y ser parte de esta hermosa comunidad.\n\n" +
  "Con cariño y los mejores deseos de:\n" +
  "✨ DIONEL ALFARO 125 OFICIAL ✨\n\n" +
  "¡Que sea un año extraordinario!";

$("shareGreetingBtn").addEventListener("click", async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: "Saludos de Dionel Alfaro 125 Oficial",
        text: textoSaludos
      });
    } catch (error) {
      if (error.name !== "AbortError") {
        await copiarTexto(textoSaludos);
      }
    }
  } else {
    await copiarTexto(textoSaludos);
  }
});

async function copiarTexto(texto) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto);
      mostrarAviso("¡Mensaje copiado! Ya puedes compartirlo. 📲");
      return;
    }

    const campo = document.createElement("textarea");
    campo.value = texto;
    campo.setAttribute("readonly", "");
    campo.style.position = "fixed";
    campo.style.opacity = "0";

    document.body.appendChild(campo);
    campo.select();

    const copiado = document.execCommand("copy");
    campo.remove();

    if (copiado) {
      mostrarAviso("¡Mensaje copiado! Ya puedes compartirlo. 📲");
    } else {
      mostrarAviso("No se pudo copiar. Intenta seleccionar el mensaje manualmente.");
    }
  } catch (error) {
    mostrarAviso("No se pudo copiar. Intenta de nuevo.");
  }
}

/* ==========================================
   FUEGOS ARTIFICIALES EN CANVAS
========================================== */

const canvas = $("fireworks");
const contexto = canvas.getContext("2d");

let anchoCanvas = 0;
let altoCanvas = 0;
let particulas = [];
let animacionActiva = false;
let ultimoFotograma = 0;
let tiempoUltimoLanzamiento = 0;

const coloresFuego = [
  "#ffd76a",
  "#ff8b6a",
  "#54d6c7",
  "#ffffff",
  "#f58cff",
  "#7fb5ff"
];

function ajustarCanvas() {
  const escala = Math.min(window.devicePixelRatio || 1, 2);

  anchoCanvas = window.innerWidth;
  altoCanvas = window.innerHeight;

  canvas.width = Math.round(anchoCanvas * escala);
  canvas.height = Math.round(altoCanvas * escala);

  canvas.style.width = anchoCanvas + "px";
  canvas.style.height = altoCanvas + "px";

  contexto.setTransform(escala, 0, 0, escala, 0, 0);
}

window.addEventListener("resize", ajustarCanvas);
ajustarCanvas();

function crearExplosion(x, y, cantidad = 65) {
  const color = elegirAleatorio(coloresFuego);

  for (let i = 0; i < cantidad; i++) {
    const angulo = (Math.PI * 2 * i) / cantidad;
    const velocidad = 1.1 + Math.random() * 4.2;

    particulas.push({
      x,
      y,
      vx: Math.cos(angulo) * velocidad,
      vy: Math.sin(angulo) * velocidad,
      alpha: 1,
      radio: 1.2 + Math.random() * 2.3,
      color,
      gravedad: 0.035 + Math.random() * 0.035,
      friccion: 0.985
    });
  }
}

function lanzarFuegos(cantidad = 70) {
  if (document.hidden) return;

  const margen = 45;

  const x = margen + Math.random() *
    Math.max(1, anchoCanvas - margen * 2);

  const y = altoCanvas * (0.15 + Math.random() * 0.42);

  crearExplosion(x, y, cantidad);
  iniciarAnimacion();
}

function iniciarAnimacion() {
  if (animacionActiva || document.hidden) return;

  animacionActiva = true;
  ultimoFotograma = 0;
  requestAnimationFrame(animarFuegos);
}

function animarFuegos(tiempo) {
  if (document.hidden) {
    animacionActiva = false;
    contexto.clearRect(0, 0, anchoCanvas, altoCanvas);
    return;
  }

  if (!animacionActiva) return;

  const delta = ultimoFotograma
    ? Math.min((tiempo - ultimoFotograma) / 16.67, 2)
    : 1;

  ultimoFotograma = tiempo;

  contexto.clearRect(0, 0, anchoCanvas, altoCanvas);

  particulas = particulas.filter((particula) => {
    particula.x += particula.vx * delta;
    particula.y += particula.vy * delta;
    particula.vx *= Math.pow(particula.friccion, delta);
    particula.vy =
      particula.vy * Math.pow(particula.friccion, delta) +
      particula.gravedad * delta;

    particula.alpha -= 0.009 * delta;

    if (particula.alpha <= 0) return false;

    contexto.globalAlpha = Math.max(0, particula.alpha);
    contexto.fillStyle = particula.color;
    contexto.beginPath();
    contexto.arc(
      particula.x,
      particula.y,
      particula.radio,
      0,
      Math.PI * 2
    );
    contexto.fill();

    return true;
  });

  contexto.globalAlpha = 1;

  if (particulas.length > 0) {
    requestAnimationFrame(animarFuegos);
  } else {
    animacionActiva = false;
    contexto.clearRect(0, 0, anchoCanvas, altoCanvas);
  }
}

/* Botones para celebrar */

$("celebrateBtn").addEventListener("click", () => {
  lanzarFuegos(95);
  setTimeout(() => lanzarFuegos(65), 250);
  setTimeout(() => lanzarFuegos(80), 550);
  mostrarAviso("¡Que comiencen los festejos! 🎆");
});

$("finalCelebrateBtn").addEventListener("click", () => {
  lanzarFuegos(100);
  setTimeout(() => lanzarFuegos(80), 250);
  setTimeout(() => lanzarFuegos(90), 500);
  setTimeout(() => lanzarFuegos(70), 750);

  mostrarAviso("¡Feliz Año Nuevo 2027! 🎉");
});

/* Fuegos artificiales automáticos moderados */

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    animacionActiva = false;
    particulas = [];
    contexto.clearRect(0, 0, anchoCanvas, altoCanvas);
  }
});

setInterval(() => {
  if (
    !document.hidden &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    Date.now() - tiempoUltimoLanzamiento > 12000
  ) {
    tiempoUltimoLanzamiento = Date.now();
    lanzarFuegos(35);
  }
}, 15000);

/* Fuegos iniciales al cargar la página */

window.addEventListener("load", () => {
  if (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    setTimeout(() => lanzarFuegos(55), 800);
    setTimeout(() => lanzarFuegos(45), 1600);
  }
});

console.log(
  "🎉 Fiesta de Año Nuevo 2027 | Dionel Alfaro 125 Oficial"
);
