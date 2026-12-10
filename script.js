/* =================================================
   BASE DE CONOCIMIENTO DE CARRERAS Y SEGMENTOS (VOCAvia)
================================================= */

const SEGMENTOS_DATA = {
  egresado: {
    titulo: "Recién egresado del colegio",
    descripcion:
      "Sabemos que elegir a los 17 o 18 años genera presión. En VOCAvia traducimos las carreras de nombres abstractos a tareas reales del día a día para que elijas con seguridad.",
    puntos: [
      "Descubre cómo es una semana real estudiando y trabajando en cada carrera.",
      "Identifica tus fortalezas sin necesidad de saberlo todo desde el primer día.",
      "Compara hasta 5 opciones antes de postular o matricularte."
    ],
    accionTexto: "Explorar con el Chat IA",
    accionDestino: "chat-ia"
  },
  cambio: {
    titulo: "Dejé una carrera y busco mi verdadero rumbo",
    descripcion:
      "Cambiar de carrera no es retroceder: es aprender qué entorno no va contigo. Te ayudamos a aprovechar tus habilidades previas y encontrar un área donde sí te sientas cómodo.",
    puntos: [
      "Detecta qué factores te hicieron abandonar (rutina, enfoque teórico, falta de práctica).",
      "Filtra carreras por entorno laboral y modalidad de trabajo.",
      "Contrasta lado a lado tus nuevas alternativas para evitar repetir una mala elección."
    ],
    accionTexto: "Ajustar mis intereses reales",
    accionDestino: "perfil"
  },
  padres: {
    titulo: "Padre o madre acompañando la decisión profesional",
    descripcion:
      "Acompañar sin imponer es clave para prevenir la deserción universitaria. Revisa datos claros sobre empleabilidad, duración, campo laboral y proyección de cada carrera.",
    puntos: [
      "Indicadores transparentes de empleabilidad y demanda del mercado.",
      "Comparación objetiva de hasta 5 carreras en una sola tabla.",
      "Información clara sobre el perfil de egreso y áreas de desempeño."
    ],
    accionTexto: "Ir al comparador de carreras",
    accionDestino: "comparador"
  }
};

const CARRERAS_CATALOGO = [
  {
    id: "ing-software",
    nombre: "Ingeniería de Software",
    area: "Tecnología",
    tags: ["Tecnología", "Datos"],
    entorno: "hibrido",
    duracion: "5 años",
    duracionNum: 5,
    empleabilidad: "96%",
    empleabilidadNum: 96,
    imagen: "assets/carrera-ingenieria.svg",
    resumen: "Diseña, construye y mantiene aplicaciones, plataformas digitales y sistemas inteligentes.",
    diaADia: "Resolver retos lógicos, programar en equipo, revisar arquitectura de sistemas y probar soluciones con usuarios.",
    habilidades: ["Pensamiento lógico", "Resolución de problemas", "Trabajo colaborativo", "Aprendizaje continuo"],
    campoLaboral: "Empresas tecnológicas, banca digital, startups, consultoría internacional y desarrollo remoto.",
    riesgoDesercion: "Suele ocurrir si se elige solo por sueldo sin disfrutar la lógica o la resolución paciente de errores."
  },
  {
    id: "diseno-ux",
    nombre: "Diseño Digital y Experiencia de Usuario (UX/UI)",
    area: "Creatividad",
    tags: ["Creatividad", "Tecnología", "Social"],
    entorno: "hibrido",
    duracion: "4 años",
    duracionNum: 4,
    empleabilidad: "89%",
    empleabilidadNum: 89,
    imagen: "assets/carrera-diseno.svg",
    resumen: "Crea productos digitales intuitivos, accesibles y centrados en las necesidades reales de las personas.",
    diaADia: "Investigar usuarios, diseñar prototipos interactivos, realizar pruebas de usabilidad y colaborar con desarrolladores.",
    habilidades: ["Empatía", "Pensamiento visual", "Investigación de usuarios", "Prototipado"],
    campoLaboral: "Equipos de producto digital, agencias de innovación, comercio electrónico y consultoría UX.",
    riesgoDesercion: "Puede frustrar si buscas solo arte libre sin metodologías de investigación y pruebas con usuarios."
  },
  {
    id: "ciencia-datos",
    nombre: "Ciencia de Datos e Inteligencia Artificial",
    area: "Tecnología",
    tags: ["Datos", "Tecnología", "Negocios"],
    entorno: "investigacion",
    duracion: "5 años",
    duracionNum: 5,
    empleabilidad: "95%",
    empleabilidadNum: 95,
    imagen: "assets/carrera-datos.svg",
    resumen: "Transforma grandes volúmenes de información en modelos predictivos y decisiones estratégicas.",
    diaADia: "Limpiar datos, entrenar algoritmos, crear visualizaciones claras y explicar hallazgos a equipos directivos.",
    habilidades: ["Estadística", "Programación", "Curiosidad analítica", "Comunicación de datos"],
    campoLaboral: "Salud, finanzas, retail, energía, investigación científica y sector público.",
    riesgoDesercion: "Requiere base sólida en matemáticas y estadística; abandonan quienes evitan el análisis cuantitativo."
  },
  {
    id: "psicologia",
    nombre: "Psicología",
    area: "Social",
    tags: ["Social", "Salud"],
    entorno: "personas",
    duracion: "5 años",
    duracionNum: 5,
    empleabilidad: "84%",
    empleabilidadNum: 84,
    imagen: "assets/carrera-psicologia.svg",
    resumen: "Comprende los procesos mentales y emocionales para promover el bienestar individual y organizacional.",
    diaADia: "Escucha activa, evaluación psicológica, diseño de intervenciones, acompañamiento clínico o gestión de talento.",
    habilidades: ["Escucha empática", "Análisis conductual", "Ética profesional", "Lectura crítica"],
    campoLaboral: "Clínicas, centros educativos, recursos humanos, psicología deportiva y consultoría.",
    riesgoDesercion: "Implica abundante lectura teórica e investigación antes de llegar a la práctica clínica."
  },
  {
    id: "administracion-negocios",
    nombre: "Administración y Estrategia de Negocios",
    area: "Negocios",
    tags: ["Negocios", "Datos", "Social"],
    entorno: "gestion",
    duracion: "4.5 años",
    duracionNum: 4.5,
    empleabilidad: "88%",
    empleabilidadNum: 88,
    imagen: "assets/carrera-negocios.svg",
    resumen: "Dirige proyectos, optimiza recursos y lidera organizaciones hacia objetivos sostenibles.",
    diaADia: "Planificar presupuestos, coordinar equipos multidisciplinarios, analizar indicadores y negociar alianzas.",
    habilidades: ["Liderazgo", "Visión estratégica", "Comunicación", "Toma de decisiones"],
    campoLaboral: "Empresas multinacionales, emprendimientos propios, finanzas, operaciones y marketing.",
    riesgoDesercion: "Es muy amplia; quienes no eligen una especialización temprana pueden sentir falta de enfoque."
  },
  {
    id: "enfermeria-salud",
    nombre: "Enfermería y Gestión del Cuidado",
    area: "Salud",
    tags: ["Salud", "Social"],
    entorno: "personas",
    duracion: "5 años",
    duracionNum: 5,
    empleabilidad: "94%",
    empleabilidadNum: 94,
    imagen: "assets/carrera-salud.svg",
    resumen: "Brinda atención clínica integral, prevención y cuidado humano directo a pacientes y comunidades.",
    diaADia: "Monitoreo clínico, procedimientos médicos, coordinación con especialistas y educación preventiva a familias.",
    habilidades: ["Vocación de servicio", "Calma bajo presión", "Precisión clínica", "Trabajo en equipo"],
    campoLaboral: "Hospitales, clínicas privadas, salud comunitaria, docencia e investigación sanitaria.",
    riesgoDesercion: "Exige alta resistencia emocional y turnos prácticos; se abandona si no existe vocación asistencial."
  }
];

/* =================================================
   ESTADO DE LA APLICACIÓN
================================================= */

const estadoApp = {
  seccionActiva: "inicio",
  segmentoActivo: "egresado",
  perfil: {
    nombre: "Explorador",
    situacion: "egresado",
    intereses: ["Tecnología", "Creatividad", "Datos"],
    modalidad: "hibrido"
  },
  afinidadesChat: {
    Tecnología: 65,
    Creatividad: 60,
    Datos: 55,
    Salud: 30,
    Negocios: 40,
    Social: 45
  },
  comparadorIds: ["ing-software", "diseno-ux"],
  carreraModalActual: null
};

/* =================================================
   INICIALIZACIÓN
================================================= */

document.addEventListener("DOMContentLoaded", () => {
  cargarEstadoLocal();
  inicializarNavegacion();
  inicializarSegmentos();
  inicializarChatIA();
  inicializarFiltrosCarreras();
  inicializarComparador();
  inicializarFormularioPerfil();
  inicializarModal();
  actualizarTodaLaInterfaz();
});

function cargarEstadoLocal() {
  try {
    const guardado = localStorage.getItem("vocavia_estado_v1");
    if (guardado) {
      const parsed = JSON.parse(guardado);
      if (parsed.perfil) estadoApp.perfil = parsed.perfil;
      if (Array.isArray(parsed.comparadorIds)) {
        estadoApp.comparadorIds = parsed.comparadorIds.slice(0, 5);
      }
      if (parsed.afinidadesChat) estadoApp.afinidadesChat = parsed.afinidadesChat;
    }
  } catch (e) {
    // Si localStorage no está disponible, continúa con valores por defecto
  }
}

function guardarEstadoLocal() {
  try {
    localStorage.setItem(
      "vocavia_estado_v1",
      JSON.stringify({
        perfil: estadoApp.perfil,
        comparadorIds: estadoApp.comparadorIds,
        afinidadesChat: estadoApp.afinidadesChat
      })
    );
  } catch (e) {
    // Ignorar errores de almacenamiento privado
  }
}

/* =================================================
   NAVEGACIÓN ENTRE SECCIONES
================================================= */

function inicializarNavegacion() {
  const navPills = document.querySelectorAll(".nav-pill");
  navPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      cambiarSeccion(btn.dataset.section);
    });
  });

  document.querySelectorAll("[data-nav-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      cambiarSeccion(btn.dataset.navTarget);
    });
  });
}

function cambiarSeccion(nombreSeccion) {
  estadoApp.seccionActiva = nombreSeccion;

  document.querySelectorAll(".nav-pill").forEach((pill) => {
    const esActiva = pill.dataset.section === nombreSeccion;
    pill.classList.toggle("active", esActiva);
    pill.setAttribute("aria-selected", String(esActiva));
  });

  document.querySelectorAll(".page-section").forEach((sec) => {
    const coincide = sec.id === `seccion-${nombreSeccion}`;
    sec.hidden = !coincide;
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =================================================
   CÁLCULO DE COMPATIBILIDAD VOCACIONAL
================================================= */

function calcularCompatibilidad(carrera) {
  const interesesUsuario = estadoApp.perfil.intereses;
  let coincidencias = 0;

  carrera.tags.forEach((tag) => {
    if (interesesUsuario.includes(tag)) coincidencias += 1;
  });

  const baseInteres = (coincidencias / carrera.tags.length) * 55;
  const promedioChat =
    carrera.tags.reduce((acc, tag) => acc + (estadoApp.afinidadesChat[tag] || 40), 0) /
    carrera.tags.length;
  const bonoEntorno = carrera.entorno === estadoApp.perfil.modalidad ? 12 : 0;

  const puntaje = Math.min(99, Math.max(42, Math.round(baseInteres + promedioChat * 0.35 + bonoEntorno)));
  return puntaje;
}

function obtenerCarrerasOrdenadas(filtroArea = "todas", criterioOrden = "compatibilidad") {
  let lista = CARRERAS_CATALOGO.map((c) => ({
    ...c,
    compatibilidad: calcularCompatibilidad(c)
  }));

  if (filtroArea !== "todas") {
    lista = lista.filter((c) => c.area === filtroArea);
  }

  if (criterioOrden === "compatibilidad") {
    lista.sort((a, b) => b.compatibilidad - a.compatibilidad);
  } else if (criterioOrden === "empleabilidad") {
    lista.sort((a, b) => b.empleabilidadNum - a.empleabilidadNum);
  } else if (criterioOrden === "duracion") {
    lista.sort((a, b) => a.duracionNum - b.duracionNum);
  }

  return lista;
}

/* =================================================
   SEGMENTOS DE USUARIO (INICIO)
================================================= */

function inicializarSegmentos() {
  const botones = document.querySelectorAll(".segment-btn");
  botones.forEach((btn) => {
    btn.addEventListener("click", () => {
      estadoApp.segmentoActivo = btn.dataset.segment;
      botones.forEach((b) => {
        const activo = b === btn;
        b.classList.toggle("active", activo);
        b.setAttribute("aria-pressed", String(activo));
      });
      renderizarPanelSegmento();
    });
  });
}

function renderizarPanelSegmento() {
  const contenedor = document.getElementById("segment-detail-card");
  const info = SEGMENTOS_DATA[estadoApp.segmentoActivo];
  if (!contenedor || !info) return;

  contenedor.innerHTML = `
    <div>
      <h3>${info.titulo}</h3>
      <p>${info.descripcion}</p>
      <ul class="segment-highlights">
        ${info.puntos.map((p) => `<li>${p}</li>`).join("")}
      </ul>
    </div>
    <div>
      <button type="button" class="btn btn-principal btn-block" id="btn-accion-segmento">
        ${info.accionTexto}
      </button>
    </div>
  `;

  document.getElementById("btn-accion-segmento").addEventListener("click", () => {
    cambiarSeccion(info.accionDestino);
  });
}

/* =================================================
   RENDERIZADO DE TARJETAS DE CARRERA
================================================= */

function crearHtmlTarjetaCarrera(carrera) {
  const enComparador = estadoApp.comparadorIds.includes(carrera.id);
  return `
    <article class="card career-card">
      <div>
        <img src="${carrera.imagen}" alt="Ilustración representativa de ${carrera.nombre}" class="career-thumb">
        <div class="career-card-top">
          <span class="badge-area">${carrera.area}</span>
          <span class="badge-match">${carrera.compatibilidad}% afinidad</span>
        </div>
        <h3 class="career-title">${carrera.nombre}</h3>
        <p class="career-summary">${carrera.resumen}</p>
      </div>

      <div>
        <div class="career-meta">
          <span>⏱️ ${carrera.duracion}</span>
          <span>💼 Empleabilidad: ${carrera.empleabilidad}</span>
        </div>
        <div class="career-actions">
          <button type="button" class="btn btn-secundario btn-sm" data-detalle-id="${carrera.id}">
            Ver perfil completo
          </button>
          <button
            type="button"
            class="btn btn-sm ${enComparador ? "btn-comparar-activo" : "btn-principal"}"
            data-toggle-comparar="${carrera.id}"
          >
            ${enComparador ? "✓ En comparador" : "+ Comparar"}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderizarSeccionesCarreras() {
  const topContenedor = document.getElementById("inicio-top-carreras");
  const gridCompleto = document.getElementById("grid-carreras-completo");

  const top3 = obtenerCarrerasOrdenadas("todas", "compatibilidad").slice(0, 3);
  if (topContenedor) {
    topContenedor.innerHTML = top3.map(crearHtmlTarjetaCarrera).join("");
  }

  const filtro = document.getElementById("filtro-area")?.value || "todas";
  const orden = document.getElementById("orden-carreras")?.value || "compatibilidad";
  const filtradas = obtenerCarrerasOrdenadas(filtro, orden);

  if (gridCompleto) {
    gridCompleto.innerHTML = filtradas.map(crearHtmlTarjetaCarrera).join("");
  }

  enlazarEventosTarjetas();
}

function enlazarEventosTarjetas() {
  document.querySelectorAll("[data-detalle-id]").forEach((btn) => {
    btn.addEventListener("click", () => abrirModalCarrera(btn.dataset.detalleId));
  });

  document.querySelectorAll("[data-toggle-comparar]").forEach((btn) => {
    btn.addEventListener("click", () => toggleCarreraComparador(btn.dataset.toggleComparar));
  });
}

function inicializarFiltrosCarreras() {
  document.getElementById("filtro-area")?.addEventListener("change", renderizarSeccionesCarreras);
  document.getElementById("orden-carreras")?.addEventListener("change", renderizarSeccionesCarreras);
}

/* =================================================
   FUNCIONALIDAD 1: CHAT ORIENTADOR IA
================================================= */

const PREGUNTAS_IA = [
  "¡Hola! Soy el orientador de VOCAvia. Cuéntame: ¿qué actividades o materias disfrutas tanto que pierdes la noción del tiempo?",
  "Interesante. Cuando trabajas en equipo, ¿prefieres diseñar la solución, analizar los datos, organizar al grupo o apoyar directamente a las personas?",
  "¿Qué es lo que más te preocupa al elegir carrera: no encontrar trabajo, aburrirte con mucha teoría o sentir que no encajas con el ambiente?",
  "¡Listo! Ya tengo un diagnóstico claro de tu perfil. Revisa el panel lateral o explora tus carreras recomendadas."
];

let indicePreguntaIA = 0;

function inicializarChatIA() {
  const chatMensajes = document.getElementById("chat-mensajes");
  const formChat = document.getElementById("form-chat-ia");
  const inputChat = document.getElementById("input-chat-usuario");
  const errorChat = document.getElementById("error-chat");

  agregarMensajeChat("bot", PREGUNTAS_IA[0]);
  renderizarBarrasAfinidad();

  document.querySelectorAll(".chip-btn").forEach((chip) => {
    chip.addEventListener("click", () => {
      inputChat.value = chip.dataset.prompt;
      formChat.dispatchEvent(new Event("submit"));
    });
  });

  formChat.addEventListener("submit", (e) => {
    e.preventDefault();
    const texto = inputChat.value.trim();

    if (texto.length < 4) {
      errorChat.textContent = "Por favor escribe al menos una frase breve sobre tus gustos o dudas.";
      errorChat.hidden = false;
      return;
    }

    errorChat.hidden = true;
    agregarMensajeChat("user", texto);
    analizarTextoUsuarioIA(texto);
    inputChat.value = "";

    indicePreguntaIA = Math.min(indicePreguntaIA + 1, PREGUNTAS_IA.length - 1);
    setTimeout(() => {
      agregarMensajeChat("bot", PREGUNTAS_IA[indicePreguntaIA]);
    }, 350);
  });

  document.getElementById("btn-reiniciar-chat").addEventListener("click", () => {
    chatMensajes.innerHTML = "";
    indicePreguntaIA = 0;
    agregarMensajeChat("bot", PREGUNTAS_IA[0]);
    mostrarToast("Conversación reiniciada.");
  });
}

function agregarMensajeChat(remitente, texto) {
  const contenedor = document.getElementById("chat-mensajes");
  const burbuja = document.createElement("div");
  burbuja.className = `msg-bubble ${remitente === "bot" ? "msg-bot" : "msg-user"}`;
  burbuja.textContent = texto;
  contenedor.appendChild(burbuja);
  contenedor.scrollTop = contenedor.scrollHeight;
}

function analizarTextoUsuarioIA(texto) {
  const lower = texto.toLowerCase();
  const reglas = [
    { area: "Tecnología", palabras: ["programar", "software", "tecnolog", "comput", "lógica", "logica", "código", "codigo", "sistema"] },
    { area: "Creatividad", palabras: ["diseñ", "creativ", "visual", "arte", "dibuj", "ux", "interfaz", "innov"] },
    { area: "Datos", palabras: ["dato", "matem", "estad", "analiz", "números", "numeros", "investig", "ia"] },
    { area: "Salud", palabras: ["salud", "medic", "hospital", "cuidar", "paciente", "clínic", "clinic", "biolog"] },
    { area: "Negocios", palabras: ["negocio", "empresa", "lider", "gestion", "gestión", "mercado", "emprend", "finanz"] },
    { area: "Social", palabras: ["persona", "ayudar", "psicolog", "escuch", "social", "enseñ", "comunidad", "human"] }
  ];

  let detectado = false;
  reglas.forEach((regla) => {
    if (regla.palabras.some((p) => lower.includes(p))) {
      estadoApp.afinidadesChat[regla.area] = Math.min(98, (estadoApp.afinidadesChat[regla.area] || 40) + 18);
      if (!estadoApp.perfil.intereses.includes(regla.area)) {
        estadoApp.perfil.intereses.push(regla.area);
      }
      detectado = true;
    }
  });

  if (!detectado) {
    estadoApp.afinidadesChat.Social = Math.min(95, estadoApp.afinidadesChat.Social + 8);
  }

  guardarEstadoLocal();
  renderizarBarrasAfinidad();
  actualizarTodaLaInterfaz();
}

function renderizarBarrasAfinidad() {
  const lista = document.getElementById("chat-afinidad-list");
  if (!lista) return;

  const entradas = Object.entries(estadoApp.afinidadesChat).sort((a, b) => b[1] - a[1]);
  lista.innerHTML = entradas
    .map(
      ([area, valor]) => `
      <div>
        <div class="afinidad-item-header">
          <span>${area}</span>
          <span>${valor}%</span>
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${valor}" aria-valuemin="0" aria-valuemax="100" aria-label="Afinidad en ${area}">
          <div class="progress-fill" style="width: ${valor}%"></div>
        </div>
      </div>
    `
    )
    .join("");

  const topCarrera = obtenerCarrerasOrdenadas("todas", "compatibilidad")[0];
  const textoRec = document.getElementById("chat-recomendacion-texto");
  if (textoRec && topCarrera) {
    textoRec.textContent = `Tu mayor compatibilidad actual es ${topCarrera.nombre} (${topCarrera.compatibilidad}% de afinidad).`;
  }
}

/* =================================================
   FUNCIONALIDAD 2: COMPARADOR DE MÁXIMO 5 CARRERAS
================================================= */

function inicializarComparador() {
  const selectAgregar = document.getElementById("select-agregar-comparador");
  if (selectAgregar) {
    CARRERAS_CATALOGO.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = `${c.nombre} (${c.area})`;
      selectAgregar.appendChild(opt);
    });
  }

  document.getElementById("btn-agregar-desde-select")?.addEventListener("click", () => {
    const id = selectAgregar.value;
    if (!id) {
      mostrarToast("Selecciona una carrera de la lista primero.", true);
      return;
    }
    toggleCarreraComparador(id, true);
  });

  document.getElementById("btn-limpiar-comparador")?.addEventListener("click", () => {
    estadoApp.comparadorIds = [];
    guardarEstadoLocal();
    actualizarTodaLaInterfaz();
    mostrarToast("Se vació el comparador de carreras.");
  });
}

function toggleCarreraComparador(idCarrera, soloAgregar = false) {
  const existe = estadoApp.comparadorIds.includes(idCarrera);

  if (existe && !soloAgregar) {
    estadoApp.comparadorIds = estadoApp.comparadorIds.filter((id) => id !== idCarrera);
    mostrarToast("Carrera retirada del comparador.");
  } else if (!existe) {
    if (estadoApp.comparadorIds.length >= 5) {
      mostrarToast("Límite alcanzado: solo puedes comparar un máximo de 5 carreras a la vez.", true);
      return;
    }
    estadoApp.comparadorIds.push(idCarrera);
    mostrarToast(`Carrera agregada al comparador (${estadoApp.comparadorIds.length}/5).`);
  } else {
    mostrarToast("Esta carrera ya está en tu tabla comparativa.");
  }

  guardarEstadoLocal();
  actualizarTodaLaInterfaz();
}

function renderizarComparador() {
  const contenedor = document.getElementById("contenedor-tabla-comparador");
  const badge = document.getElementById("badge-cupo-comparador");
  const contadorHeader = document.getElementById("contador-comparador-header");

  const total = estadoApp.comparadorIds.length;
  if (badge) badge.textContent = `${total} de 5 seleccionadas`;
  if (contadorHeader) contadorHeader.textContent = String(total);

  if (!contenedor) return;

  if (total === 0) {
    contenedor.innerHTML = `
      <div class="card">
        <h3>Aún no has seleccionado carreras para comparar</h3>
        <p class="text-muted">Agrega entre 2 y 5 carreras desde el catálogo o usando el selector superior para contrastar su duración, empleabilidad y actividades reales.</p>
        <button type="button" class="btn btn-principal" data-nav-target="carreras">Ir a explorar carreras</button>
      </div>
    `;
    contenedor.querySelector("[data-nav-target]")?.addEventListener("click", () => cambiarSeccion("carreras"));
    return;
  }

  const seleccionadas = estadoApp.comparadorIds
    .map((id) => CARRERAS_CATALOGO.find((c) => c.id === id))
    .filter(Boolean)
    .map((c) => ({ ...c, compatibilidad: calcularCompatibilidad(c) }));

  contenedor.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Criterio de análisis</th>
          ${seleccionadas
            .map(
              (c) => `
            <th>
              <div>${c.nombre}</div>
              <button type="button" class="btn btn-secundario btn-sm" style="margin-top:0.5rem;" data-quitar-comp="${c.id}">
                Quitar
              </button>
            </th>
          `
            )
            .join("")}
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Compatibilidad contigo</td>
          ${seleccionadas.map((c) => `<td><span class="badge-match">${c.compatibilidad}% afinidad</span></td>`).join("")}
        </tr>
        <tr>
          <td>Área vocacional</td>
          ${seleccionadas.map((c) => `<td>${c.area}</td>`).join("")}
        </tr>
        <tr>
          <td>Duración estimada</td>
          ${seleccionadas.map((c) => `<td>${c.duracion}</td>`).join("")}
        </tr>
        <tr>
          <td>Empleabilidad</td>
          ${seleccionadas.map((c) => `<td><strong>${c.empleabilidad}</strong></td>`).join("")}
        </tr>
        <tr>
          <td>¿Qué harás en el día a día?</td>
          ${seleccionadas.map((c) => `<td>${c.diaADia}</td>`).join("")}
        </tr>
        <tr>
          <td>Campo laboral</td>
          ${seleccionadas.map((c) => `<td>${c.campoLaboral}</td>`).join("")}
        </tr>
        <tr>
          <td>Alerta para evitar deserción</td>
          ${seleccionadas.map((c) => `<td>${c.riesgoDesercion}</td>`).join("")}
        </tr>
      </tbody>
    </table>
  `;

  contenedor.querySelectorAll("[data-quitar-comp]").forEach((btn) => {
    btn.addEventListener("click", () => toggleCarreraComparador(btn.dataset.quitarComp));
  });
}

/* =================================================
   FUNCIONALIDAD 3: MODAL PERFIL DE CARRERA
================================================= */

function inicializarModal() {
  const modal = document.getElementById("modal-carrera");
  document.getElementById("btn-cerrar-modal")?.addEventListener("click", cerrarModalCarrera);
  document.getElementById("btn-modal-cerrar-sec")?.addEventListener("click", cerrarModalCarrera);

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModalCarrera();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) cerrarModalCarrera();
  });

  document.getElementById("btn-modal-comparar")?.addEventListener("click", () => {
    if (estadoApp.carreraModalActual) {
      toggleCarreraComparador(estadoApp.carreraModalActual);
      actualizarBotonModalComparar();
    }
  });
}

function abrirModalCarrera(idCarrera) {
  const carrera = CARRERAS_CATALOGO.find((c) => c.id === idCarrera);
  if (!carrera) return;

  estadoApp.carreraModalActual = idCarrera;
  const compatibilidad = calcularCompatibilidad(carrera);

  document.getElementById("modal-carrera-area").textContent = `${carrera.area} · ${compatibilidad}% afinidad`;
  document.getElementById("modal-carrera-titulo").textContent = carrera.nombre;

  document.getElementById("modal-carrera-body").innerHTML = `
    <p><strong>Resumen profesional:</strong> ${carrera.resumen}</p>
    <p><strong>¿En qué te desempeñarás día a día?</strong> ${carrera.diaADia}</p>
    <p><strong>Campo laboral:</strong> ${carrera.campoLaboral}</p>
    <p><strong>Duración:</strong> ${carrera.duracion} · <strong>Empleabilidad referencial:</strong> ${carrera.empleabilidad}</p>
    <p><strong>Habilidades clave que desarrollarás:</strong> ${carrera.habilidades.join(", ")}.</p>
    <div class="form-error-msg" style="margin-top:0.75rem;">
      <strong>Clave para no abandonar:</strong> ${carrera.riesgoDesercion}
    </div>
  `;

  actualizarBotonModalComparar();
  document.getElementById("modal-carrera").hidden = false;
  document.getElementById("btn-cerrar-modal").focus();
}

function actualizarBotonModalComparar() {
  const btn = document.getElementById("btn-modal-comparar");
  if (!btn || !estadoApp.carreraModalActual) return;
  const enComp = estadoApp.comparadorIds.includes(estadoApp.carreraModalActual);
  btn.textContent = enComp ? "Quitar del comparador" : "Agregar al comparador";
}

function cerrarModalCarrera() {
  document.getElementById("modal-carrera").hidden = true;
  estadoApp.carreraModalActual = null;
}

/* =================================================
   FUNCIONALIDAD 4: PERSONALIZAR PERFIL
================================================= */

function inicializarFormularioPerfil() {
  const form = document.getElementById("form-perfil-usuario");
  const errorEl = document.getElementById("error-perfil");

  sincronizarInputsConEstado();

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("perfil-nombre").value.trim();
    const situacion = document.getElementById("perfil-situacion").value;
    const modalidad = document.getElementById("perfil-modalidad").value;
    const seleccionados = Array.from(
      document.querySelectorAll('input[name="intereses"]:checked')
    ).map((el) => el.value);

    if (!nombre) {
      errorEl.textContent = "Por favor ingresa un nombre o apodo para personalizar tu perfil.";
      errorEl.hidden = false;
      return;
    }

    if (seleccionados.length === 0) {
      errorEl.textContent = "Selecciona al menos un área de interés para calcular tus carreras afines.";
      errorEl.hidden = false;
      return;
    }

    errorEl.hidden = true;
    estadoApp.perfil = {
      nombre,
      situacion,
      intereses: seleccionados,
      modalidad
    };

    guardarEstadoLocal();
    actualizarTodaLaInterfaz();
    mostrarToast("Perfil actualizado. Carreras recalculadas según tus intereses.");
  });

  document.getElementById("btn-restablecer-perfil")?.addEventListener("click", () => {
    estadoApp.perfil = {
      nombre: "Explorador",
      situacion: "egresado",
      intereses: ["Tecnología", "Creatividad", "Datos"],
      modalidad: "hibrido"
    };
    sincronizarInputsConEstado();
    guardarEstadoLocal();
    actualizarTodaLaInterfaz();
    mostrarToast("Perfil restablecido a valores iniciales.");
  });
}

function sincronizarInputsConEstado() {
  const inputNombre = document.getElementById("perfil-nombre");
  const selectSit = document.getElementById("perfil-situacion");
  const selectMod = document.getElementById("perfil-modalidad");

  if (inputNombre) inputNombre.value = estadoApp.perfil.nombre;
  if (selectSit) selectSit.value = estadoApp.perfil.situacion;
  if (selectMod) selectMod.value = estadoApp.perfil.modalidad;

  document.querySelectorAll('input[name="intereses"]').forEach((chk) => {
    chk.checked = estadoApp.perfil.intereses.includes(chk.value);
  });
}

function renderizarResumenPerfil() {
  const saludo = document.getElementById("header-saludo");
  const contIntereses = document.getElementById("contador-intereses-header");
  const resumenBox = document.getElementById("resumen-perfil-contenedor");

  if (saludo) saludo.textContent = `Hola, ${estadoApp.perfil.nombre}`;
  if (contIntereses) contIntereses.textContent = String(estadoApp.perfil.intereses.length);

  if (resumenBox) {
    const top = obtenerCarrerasOrdenadas("todas", "compatibilidad")[0];
    resumenBox.innerHTML = `
      <p><strong>Usuario:</strong> ${estadoApp.perfil.nombre}</p>
      <p><strong>Intereses activos:</strong> ${estadoApp.perfil.intereses.join(", ")}</p>
      <p><strong>Entorno preferido:</strong> ${estadoApp.perfil.modalidad}</p>
      <div class="sidebar-divider"></div>
      <p><strong>Carrera #1 sugerida:</strong> ${top ? `${top.nombre} (${top.compatibilidad}%)` : "Explora el catálogo"}</p>
    `;
  }
}

/* =================================================
   ACTUALIZACIÓN GLOBAL Y NOTIFICACIONES
================================================= */

function actualizarTodaLaInterfaz() {
  renderizarPanelSegmento();
  renderizarSeccionesCarreras();
  renderizarComparador();
  renderizarResumenPerfil();
  renderizarBarrasAfinidad();
}

let timeoutToast = null;
function mostrarToast(mensaje, esAdvertencia = false) {
  const toast = document.getElementById("toast-notificacion");
  if (!toast) return;

  toast.textContent = mensaje;
  toast.classList.toggle("toast-warning", esAdvertencia);
  toast.hidden = false;

  clearTimeout(timeoutToast);
  timeoutToast = setTimeout(() => {
    toast.hidden = true;
  }, 3400);
}
