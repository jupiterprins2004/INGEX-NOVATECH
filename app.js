
const SERIE_MENSUAL_2026 = [
  { mes: "Ene", ndvi: 0.667, ndmi: 0.299, validas: 5 },
  { mes: "Feb", ndvi: 0.605, ndmi: 0.305, validas: 4 },
  { mes: "Mar", ndvi: 0.703, ndmi: 0.265, validas: 9 },
  { mes: "Abr", ndvi: 0.711, ndmi: 0.265, validas: 6 },
  { mes: "May", ndvi: 0.650, ndmi: 0.283, validas: 11 },
  { mes: "Jun", ndvi: 0.654, ndmi: 0.235, validas: 9 },
  { mes: "Jul", ndvi: 0.658, ndmi: 0.232, validas: 11 },
  { mes: "Ago", ndvi: 0.355, ndmi: 0.214, validas: 2 },
  { mes: "Sep", ndvi: 0.401, ndmi: 0.086, validas: 12 },
  { mes: "Oct", ndvi: 0.519, ndmi: 0.090, validas: 10 },
  { mes: "Nov", ndvi: 0.554, ndmi: 0.131, validas: 13 },
  { mes: "Dic", ndvi: 0.544, ndmi: 0.249, validas: 3 }
];

const MAPAS_TERRITORIO = {
  ndvi: {
    izq: "img/ndvi_verano.jpg",
    der: "img/ndvi_lluvias.jpg",
    min: "Menor vegetación (0,15)",
    max: "Mayor vegetación (0,85)",
    grad: "grad-ndvi"
  },
  ndmi: {
    izq: "img/ndmi_verano.jpg",
    der: "img/ndmi_lluvias.jpg",
    min: "Más seco (-0,15)",
    max: "Más húmedo (0,45)",
    grad: "grad-ndmi"
  }
};

function actualizarComparadorTerritorio(indice) {
  const cfg = MAPAS_TERRITORIO[indice];
  if (!cfg) return;
  document.getElementById("imgIzq").src = cfg.izq;
  document.getElementById("imgDer").src = cfg.der;
  document.getElementById("leyendaMin").textContent = cfg.min;
  document.getElementById("leyendaMax").textContent = cfg.max;
  const g = document.getElementById("leyendaGrad");
  g.classList.remove("grad-ndvi", "grad-ndmi");
  g.classList.add(cfg.grad);
  sincronizarAnchoOverlay();
}

function sincronizarAnchoOverlay() {
  const wrap = document.getElementById("comparadorWrap");
  const imgIzq = document.getElementById("imgIzq");
  const overlay = document.getElementById("comparadorOverlay");
  const slider = document.getElementById("sliderComparador");
  if (!wrap || !imgIzq || !overlay || !slider) return;
  const w = wrap.clientWidth;
  if (w > 0) {
    imgIzq.style.width = w + "px";
  }
  overlay.style.width = slider.value + "%";
}

function dibujarSerieAnual() {
  const canvas = document.getElementById("canvasSerieAnual");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const padL = 52, padR = 24, padT = 34, padB = 42;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const yMin = 0.0, yMax = 0.85;

  // Fondo blanco
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);

  // Grilla horizontal
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  ctx.font = "12px sans-serif";
  ctx.fillStyle = "#52606d";
  for (let v = 0; v <= 0.8; v += 0.2) {
    const y = padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - padR, y);
    ctx.stroke();
    ctx.fillText(v.toFixed(1), 14, y + 4);
  }

  // Franja epoca seca (Ago-Sep)
  const xAt = (i) => padL + (i / (SERIE_MENSUAL_2026.length - 1)) * plotW;
  const yAt = (val) => padT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

  ctx.fillStyle = "rgba(230, 194, 110, 0.16)";
  const xAgo = xAt(7) - 18;
  const xSep = xAt(8) + 18;
  ctx.fillRect(xAgo, padT, xSep - xAgo, plotH);
  ctx.fillStyle = "#8c621c";
  ctx.font = "11px sans-serif";
  ctx.fillText("Época seca", xAgo + 6, padT + 14);

  // Etiquetas meses
  ctx.fillStyle = "#334e68";
  ctx.font = "12px sans-serif";
  SERIE_MENSUAL_2026.forEach((d, i) => {
    const x = xAt(i);
    ctx.fillText(d.mes, x - 11, h - 16);
  });

  // Dibujar linea
  function trazarSerie(clave, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    SERIE_MENSUAL_2026.forEach((d, i) => {
      const x = xAt(i), y = yAt(d[clave]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    SERIE_MENSUAL_2026.forEach((d, i) => {
      const x = xAt(i), y = yAt(d[clave]);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  trazarSerie("ndvi", "#1f6f43");
  trazarSerie("ndmi", "#0b6e99");

  // Leyenda superior
  ctx.fillStyle = "#1f6f43";
  ctx.fillRect(padL, 10, 14, 10);
  ctx.fillStyle = "#1f2933";
  ctx.font = "bold 12px sans-serif";
  ctx.fillText("NDVI (Vegetación)", padL + 20, 19);

  ctx.fillStyle = "#0b6e99";
  ctx.fillRect(padL + 155, 10, 14, 10);
  ctx.fillStyle = "#1f2933";
  ctx.fillText("NDMI (Humedad)", padL + 175, 19);
}

// Muellamues: Cultivos y Territorio - INGEX NOVATECH

const LOTES = {
  P1: {
    codigo: "Lote P1",
    resumen: "Variedad Superior • Aprox. 2.000 m²",
    metricas: [
      { etiqueta: "Variedad", valor: "Superior" },
      { etiqueta: "Área declarada", valor: "20 x 100 m (2.000 m²)" },
      { etiqueta: "Referencia mapa", valor: "2.694,81 m²" },
      { etiqueta: "Etapa actual", valor: "Floración" }
    ],
    campos: [
      ["Fuente de información", "Entrevista al agricultor."],
      ["Dimensiones del lote", "Aprox. 20 x 100 m (2.000 m² / 0,20 ha). Todo el lote fue sembrado el mismo día. Referencia en mapa: 2.694,81 m² y perímetro de 252,42 m."],
      ["Variedad de papa", "Superior."],
      ["Siembra y etapa actual", "Fecha de siembra: 16 de septiembre de 2026. Etapa actual: floración. Cosecha estimada: marzo."],
      ["Uso anterior del suelo", "El cultivo inmediatamente anterior también fue papa. Antes de ese ciclo el terreno estuvo en pasto durante más de 10 años."],
      ["Clima y agua", "Cultivo dependiente únicamente de lluvia. No se han presentado heladas y la humedad ha sido suficiente durante el ciclo."],
      ["Estado del cultivo y plagas", "Desarrollo normal, sin anomalías reportadas. Al inicio (época de verano) se presentó polilla guatemalteca, actualmente controlada; el agricultor señala que disminuyó con las lluvias."],
      ["Labores recientes", "Fumigación realizada 8 días antes de la entrevista."],
      ["Interés del agricultor", "Conocer mejor las enfermedades y plagas que afectan la papa y mejorar la calidad de la semilla según la variedad para obtener mejor producción."]
    ],
    fotos: [
      { src: "img/mapa_p1.jpg", texto: "Referencia del lote P1 en mapa (2.694,81 m²)" }
    ],
    sectoresTexto: "Sectores A, B y C: agregar fotografías del recorrido de campo en la carpeta img/."
  },
  P2: {
    codigo: "Lote P2",
    resumen: "Capira y Superior • Aprox. media hectárea",
    metricas: [
      { etiqueta: "Variedades", valor: "Capira y Superior" },
      { etiqueta: "Área declarada", valor: "Aprox. 0,5 ha (5.000 m²)" },
      { etiqueta: "Cuadros mapa", valor: "P2-A y P2-B (4.016,62 m²)" },
      { etiqueta: "Edad aprox.", valor: "3 meses (cosecha marzo)" }
    ],
    campos: [
      ["Fuente de información", "Entrevista al agricultor."],
      ["Responsable", "Dueño del cultivo; siembra papa para el sostenimiento de la familia."],
      ["Extensión del lote", "Aprox. media hectárea (5.000 m²). Referencia en mapa: cuadro P2-A (1.549,80 m², perímetro 176,56 m) y cuadro P2-B (2.466,82 m², perímetro 205,70 m). Suma de referencia: 4.016,62 m²."],
      ["Variedades de papa", "Capira y Superior."],
      ["Edad y cosecha estimada", "Aprox. 3 meses de sembrada. Cosecha estimada: marzo."],
      ["Clima y agua", "Afectado por heladas y sequías. No cuenta con sistema de riego ni motobombas, y las quebradas quedan lejos, por lo que en verano merma la producción."],
      ["Plagas y problemas observados", "Presencia de minador. Producción desigual (de 10 bultos sembrados sale papa gruesa, pareja y pequeña/mura). Presenta matas amarillas que el agricultor asocia con virosis y selección de semilla; cuando aparecen, las arranca y no las usa como semilla."],
      ["Fertilización y manejo", "Nutrimón Triple 15 en la siembra y 13-26-6 en el reabone (proporción de 1 bulto de abono por bulto de papa sembrado, para conservar humedad). Fumigaciones cada 8 a 10 días como máximo."],
      ["Interés del agricultor", "Contar con una herramienta que lo oriente para identificar enfermedades y qué fungicidas aplicar, buscando que el cultivo crezca y produzca de forma pareja."]
    ],
    fotos: [
      { src: "img/foto_p2_cultivo.jpg", texto: "Vista general del cultivo en floración (Lote P2)" },
      { src: "img/foto_p2_campo.jpg", texto: "Registro en campo durante la entrevista (Lote P2)" },
      { src: "img/mapa_p2a.jpg", texto: "Referencia en mapa cuadro P2-A (1.549,80 m²)" },
      { src: "img/mapa_p2b.jpg", texto: "Referencia en mapa cuadro P2-B (2.466,82 m²)" }
    ],
    sectoresTexto: "Sectores A, B y C: se pueden sumar nuevas fotos de seguimiento en campo."
  }
};

const GUIA_CAMPO = [
  {
    categoria: "plagas",
    etiqueta: "Plagas",
    titulo: "Polilla guatemalteca",
    puntos: [
      "Qué observar: presencia de polillas pequeñas al atardecer, grietas en el suelo cerca de los surcos o daños en tubérculos descubiertos.",
      "Qué anotar en la bitácora: sector del lote, si el suelo está seco o agrietado y fecha de la última lluvia.",
      "Cuándo consultar: si aparecen daños repetidos en varias matas o en tubérculos antes de cosecha, llevar foto clara a un técnico local."
    ]
  },
  {
    categoria: "plagas",
    etiqueta: "Plagas",
    titulo: "Minador de la hoja",
    puntos: [
      "Qué observar: caminos o galerías claras dibujadas sobre las hojas verdes y puntos pequeños de picadura.",
      "Qué anotar en la bitácora: si aparece solo en bordes del lote o en varios sectores (A, B y C).",
      "Cuándo consultar: cuando las hojas afectadas empiezan a secarse rápido y se nota avance semana a semana."
    ]
  },
  {
    categoria: "semilla",
    etiqueta: "Hojas y semilla",
    titulo: "Matas amarillas y selección de semilla",
    puntos: [
      "Qué observar: plantas con hojas amarillas, enrolladas o más pequeñas que el resto del surco.",
      "Práctica útil: marcar o separar las matas afectadas para no guardar su papa como semilla del siguiente ciclo.",
      "Cuándo consultar: tomar foto de la planta completa y de una hoja de cerca para revisar con un agrónomo si se trata de virus, falta de nutrientes o humedad."
    ]
  },
  {
    categoria: "suelo",
    etiqueta: "Suelo y agua",
    titulo: "Cobertura del suelo y humedad",
    puntos: [
      "Qué observar: suelo descubierto entre surcos, costras por lluvia fuerte, charcos o arrastre de tierra en zonas con pendiente.",
      "Por qué importa: mantener cobertura vegetal y buena estructura ayuda a proteger el suelo de la lluvia y a conservar humedad en verano.",
      "Qué anotar en la bitácora: si el suelo conserva humedad al tacto y en qué sector se seca más rápido."
    ]
  }
];

const PREGUNTAS_TALLER = [
  {
    id: "q1",
    texto: "1. ¿Una foto común tomada con el celular permite calcular NDVI por sí sola?",
    correcta: "No",
    explicacion: "No. El NDVI necesita banda infrarroja cercana (NIR), que una cámara normal de celular no mide."
  },
  {
    id: "q2",
    texto: "2. ¿Un color en un mapa satelital basta para afirmar qué enfermedad tiene una planta?",
    correcta: "No",
    explicacion: "No. Un cambio de color solo indica una diferencia para ir a revisar en campo; no reemplaza la revisión directa."
  },
  {
    id: "q3",
    texto: "3. ¿La cobertura del suelo ayuda a protegerlo del impacto directo de la lluvia?",
    correcta: "Sí",
    explicacion: "Sí. Reduce el arrastre del suelo y favorece que el agua se infiltre mejor."
  }
];

const STORAGE_KEY = "muellamues_bitacora_v1";
let loteActual = "P1";
let filtroGuiaActual = "todos";
let registros = [];
let respuestasTaller = {};

// Utilidades
function mostrarToast(mensaje) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = mensaje;
  el.classList.add("visible");
  clearTimeout(mostrarToast._t);
  mostrarToast._t = setTimeout(() => el.classList.remove("visible"), 2600);
}

function cargarRegistros() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) registros = parsed;
    }
  } catch (e) {
    registros = [];
  }
}

function guardarRegistros() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(registros));
  } catch (e) {
    // En entornos sin almacenamiento persistente se mantiene en memoria
  }
}

function escaparHTML(txt) {
  return String(txt)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// 1. Navegacion por pestanas
function activarTab(idSeccion) {
  document.querySelectorAll(".seccion").forEach((sec) => {
    sec.classList.toggle("activa", sec.id === idSeccion);
  });
  document.querySelectorAll(".btn-tab").forEach((btn) => {
    btn.classList.toggle("activo", btn.dataset.tab === idSeccion);
  });
  if (idSeccion === "tecnologia") {
    dibujarSimuladorPixel();
  }
  if (idSeccion === "territorio") {
    sincronizarAnchoOverlay();
    dibujarSerieAnual();
  }
}

// 2. Renderizado de casos (P1 / P2)
function renderCaso(codigo) {
  loteActual = codigo;
  const datos = LOTES[codigo];
  if (!datos) return;

  document.querySelectorAll(".btn-lote").forEach((b) => {
    b.classList.toggle("activo", b.dataset.lote === codigo);
  });

  const contResumen = document.getElementById("resumenLote");
  contResumen.innerHTML = datos.metricas
    .map(
      (m) => `
      <div class="metrica">
        <div class="etiqueta">${escaparHTML(m.etiqueta)}</div>
        <div class="valor">${escaparHTML(m.valor)}</div>
      </div>`
    )
    .join("");

  const tbody = document.getElementById("tablaFichaBody");
  tbody.innerHTML = datos.campos
    .map(
      ([k, v]) => `
      <tr>
        <th>${escaparHTML(k)}</th>
        <td>${escaparHTML(v)}</td>
      </tr>`
    )
    .join("");

  const galeria = document.getElementById("galeriaLote");
  galeria.innerHTML = datos.fotos
    .map(
      (f, idx) => `
      <figure class="item-foto" data-foto-idx="${idx}">
        <img src="${f.src}" alt="${escaparHTML(f.texto)}">
        <figcaption>${escaparHTML(f.texto)}</figcaption>
      </figure>`
    )
    .join("");

  galeria.querySelectorAll(".item-foto").forEach((fig) => {
    fig.addEventListener("click", () => {
      const foto = datos.fotos[Number(fig.dataset.fotoIdx)];
      abrirModalFoto(foto.src, foto.texto);
    });
  });

  document.getElementById("notaSectores").textContent = datos.sectoresTexto;
}

function abrirModalFoto(src, caption) {
  const modal = document.getElementById("modalFoto");
  document.getElementById("modalImg").src = src;
  document.getElementById("modalCaption").textContent = caption;
  modal.classList.add("abierto");
}

function cerrarModalFoto() {
  document.getElementById("modalFoto").classList.remove("abierto");
}

// 3. Bitacora de visitas
function renderBitacora() {
  const filtro = document.getElementById("filtroLoteBitacora").value;
  const cont = document.getElementById("listaRegistros");
  const filtrados = filtro === "todos" ? registros : registros.filter((r) => r.lote === filtro);

  document.getElementById("contadorRegistros").textContent = `${filtrados.length} registro(s)`;

  if (filtrados.length === 0) {
    cont.innerHTML =
      '<div class="estado-vacio">Todavía no hay visitas registradas con este filtro. Completa el formulario de arriba para guardar la primera observación.</div>';
    return;
  }

  cont.innerHTML = filtrados
    .map(
      (r) => `
      <div class="registro-item">
        <div class="registro-top">
          <div>
            <span class="badge">${escaparHTML(r.lote)}</span>
            <span class="badge">${escaparHTML(r.sector)}</span>
            <span class="badge">${escaparHTML(r.estado)}</span>
            <small style="color:#52606d; margin-left:6px;">${escaparHTML(r.fecha)}</small>
          </div>
          <button type="button" class="btn btn-peligro" data-borrar-id="${r.id}">Eliminar</button>
        </div>
        <p style="margin:4px 0;"><strong>Observación:</strong> ${escaparHTML(r.observacion)}</p>
        ${r.tarea ? `<p style="margin:4px 0; color:#52606d;"><strong>Seguimiento:</strong> ${escaparHTML(r.tarea)}</p>` : ""}
      </div>`
    )
    .join("");

  cont.querySelectorAll("[data-borrar-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.borrarId;
      registros = registros.filter((x) => x.id !== id);
      guardarRegistros();
      renderBitacora();
      mostrarToast("Registro eliminado");
    });
  });
}

function exportarArchivo(nombre, contenido, mime) {
  const blob = new Blob([contenido], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// 4. Guia de campo
function renderGuia() {
  const cont = document.getElementById("gridGuia");
  const lista =
    filtroGuiaActual === "todos"
      ? GUIA_CAMPO
      : GUIA_CAMPO.filter((g) => g.categoria === filtroGuiaActual);

  cont.innerHTML = lista
    .map(
      (g) => `
      <article class="card-guia">
        <span class="badge">${escaparHTML(g.etiqueta)}</span>
        <h3>${escaparHTML(g.titulo)}</h3>
        <ul>
          ${g.puntos.map((p) => `<li>${escaparHTML(p)}</li>`).join("")}
        </ul>
      </article>`
    )
    .join("");
}

// 5. Simulador NDVI y tamano de pixel
function actualizarNDVI() {
  const nir = parseFloat(document.getElementById("inputNir").value);
  const rojo = parseFloat(document.getElementById("inputRojo").value);

  document.getElementById("valNir").textContent = nir.toFixed(2);
  document.getElementById("valRojo").textContent = rojo.toFixed(2);

  const numEl = document.getElementById("ndviValor");
  const descEl = document.getElementById("ndviInterpretacion");
  const marcaEl = document.getElementById("marcadorNdvi");

  if (nir + rojo === 0) {
    numEl.textContent = "No definido";
    descEl.textContent = "Cuando NIR y Rojo son 0, la división (0 / 0) no está definida.";
    marcaEl.style.left = "50%";
    return;
  }

  const ndvi = (nir - rojo) / (nir + rojo);
  numEl.textContent = ndvi.toFixed(2);

  const pct = Math.max(0, Math.min(100, ((ndvi + 1) / 2) * 100));
  marcaEl.style.left = pct.toFixed(1) + "%";

  if (ndvi < 0.1) {
    descEl.textContent = "Valor bajo: en imágenes satelitales suele corresponder a suelo desnudo, nubes o agua.";
  } else if (ndvi < 0.4) {
    descEl.textContent = "Valor moderado: cobertura vegetal escasa o cultivo en etapa inicial.";
  } else {
    descEl.textContent = "Valor alto: follaje verde denso. Igual requiere verificación en campo para conocer el estado real.";
  }
}

function dibujarSimuladorPixel() {
  const canvas = document.getElementById("canvasPixel");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const res = Number(document.getElementById("selectResolucion").value); // 10 o 30 m

  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Lote de ejemplo: 100 m de largo x 20 m de ancho
  const pad = 26;
  const drawW = w - pad * 2;
  const drawH = h - pad * 2;
  const escala = Math.min(drawW / 100, drawH / 40);
  const loteW = 100 * escala;
  const loteH = 20 * escala;
  const ox = (w - loteW) / 2;
  const oy = (h - loteH) / 2;

  // Fondo terreno
  ctx.fillStyle = "#eef2ec";
  ctx.fillRect(0, 0, w, h);

  // Celdas del satelite
  const paso = res * escala;
  const cols = Math.ceil(loteW / paso);
  const filas = Math.ceil(loteH / paso);

  for (let c = 0; c < cols; c++) {
    for (let f = 0; f < filas; f++) {
      const px = ox + c * paso;
      const py = oy + f * paso;
      ctx.fillStyle = (c + f) % 2 === 0 ? "rgba(47, 111, 78, 0.28)" : "rgba(47, 111, 78, 0.42)";
      ctx.fillRect(px, py, paso, paso);
      ctx.strokeStyle = "#1f4d36";
      ctx.lineWidth = 1;
      ctx.strokeRect(px, py, paso, paso);
    }
  }

  // Borde real del lote (20 x 100 m)
  ctx.strokeStyle = "#9b1c1c";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(ox, oy, loteW, loteH);

  ctx.fillStyle = "#1f2933";
  ctx.font = "12px sans-serif";
  ctx.fillText("Lote ejemplo: 100 m x 20 m (borde rojo)", ox, oy - 8);

  const info = document.getElementById("textoPixel");
  if (res === 10) {
    info.textContent = "Con píxel de 10 m (ej. Sentinel-2): el lote de 20 × 100 m cabe en aprox. 2 × 10 = 20 píxeles. Sirve para ver diferencias generales, no plantas individuales.";
  } else {
    info.textContent = "Con píxel de 30 m (ej. Landsat): un solo píxel es más ancho que el lote de 20 m y mezcla el cultivo con los bordes o pastos vecinos.";
  }
}

// 6. Preguntas del taller
function renderTaller() {
  const cont = document.getElementById("listaPreguntas");
  cont.innerHTML = PREGUNTAS_TALLER.map((p) => {
    const resp = respuestasTaller[p.id];
    let fb = "";
    if (resp) {
      const ok = resp === p.correcta;
      fb = `<div class="feedback-q ${ok ? "feedback-ok" : "feedback-err"}">${ok ? "Correcto." : "Revisa esta idea:"} ${escaparHTML(p.explicacion)}</div>`;
    }
    return `
      <div class="pregunta-box">
        <p>${escaparHTML(p.texto)}</p>
        <div class="opciones-btn">
          <button type="button" class="btn-opcion ${resp === "Sí" ? "seleccionada" : ""}" data-q="${p.id}" data-val="Sí">Sí</button>
          <button type="button" class="btn-opcion ${resp === "No" ? "seleccionada" : ""}" data-q="${p.id}" data-val="No">No</button>
        </div>
        ${fb}
      </div>`;
  }).join("");

  cont.querySelectorAll(".btn-opcion").forEach((btn) => {
    btn.addEventListener("click", () => {
      respuestasTaller[btn.dataset.q] = btn.dataset.val;
      renderTaller();
    });
  });

  const contestadas = Object.keys(respuestasTaller).length;
  const aciertos = PREGUNTAS_TALLER.filter((p) => respuestasTaller[p.id] === p.correcta).length;
  document.getElementById("puntajeTaller").textContent =
    contestadas > 0 ? `Respuestas correctas: ${aciertos} de ${PREGUNTAS_TALLER.length}` : "Selecciona Sí o No en cada pregunta.";
}

// Inicializacion
document.addEventListener("DOMContentLoaded", () => {
  // Fecha por defecto en bitacora
  const hoy = new Date();
  const yyyy = hoy.getFullYear();
  const mm = String(hoy.getMonth() + 1).padStart(2, "0");
  const dd = String(hoy.getDate()).padStart(2, "0");
  document.getElementById("fechaVisita").value = `${yyyy}-${mm}-${dd}`;

  // Navegacion
  document.querySelectorAll(".btn-tab").forEach((btn) => {
    btn.addEventListener("click", () => activarTab(btn.dataset.tab));
  });

  // Selector de lotes
  document.querySelectorAll(".btn-lote").forEach((btn) => {
    btn.addEventListener("click", () => renderCaso(btn.dataset.lote));
  });

  // Modal de fotos
  document.getElementById("btnCerrarModal").addEventListener("click", cerrarModalFoto);
  document.getElementById("modalFoto").addEventListener("click", (e) => {
    if (e.target.id === "modalFoto") cerrarModalFoto();
  });

  // Bitacora
  cargarRegistros();
  renderBitacora();

  document.getElementById("formBitacora").addEventListener("submit", (e) => {
    e.preventDefault();
    const fecha = document.getElementById("fechaVisita").value;
    const lote = document.getElementById("loteVisita").value;
    const sector = document.getElementById("sectorVisita").value;
    const estado = document.getElementById("estadoVisita").value;
    const observacion = document.getElementById("obsVisita").value.trim();
    const tarea = document.getElementById("tareaVisita").value.trim();

    if (!observacion) {
      mostrarToast("Escribe una observación antes de guardar.");
      return;
    }

    registros.unshift({
      id: "reg_" + Date.now(),
      fecha,
      lote,
      sector,
      estado,
      observacion,
      tarea
    });

    guardarRegistros();
    renderBitacora();
    document.getElementById("obsVisita").value = "";
    document.getElementById("tareaVisita").value = "";
    mostrarToast("Observación guardada en el dispositivo");
  });

  document.getElementById("filtroLoteBitacora").addEventListener("change", renderBitacora);

  document.getElementById("btnExportarCSV").addEventListener("click", () => {
    if (registros.length === 0) {
      mostrarToast("No hay registros para exportar.");
      return;
    }
    const encabezados = ["fecha", "lote", "sector", "estado", "observacion", "seguimiento"];
    const filas = registros.map((r) =>
      [r.fecha, r.lote, r.sector, r.estado, r.observacion, r.tarea]
        .map((c) => '"' + String(c || "").replace(/"/g, '""') + '"')
        .join(",")
    );
    exportarArchivo("bitacora_muellamues.csv", "\uFEFF" + [encabezados.join(","), ...filas].join("\n"), "text/csv;charset=utf-8;");
    mostrarToast("Archivo CSV descargado");
  });

  document.getElementById("btnExportarJSON").addEventListener("click", () => {
    if (registros.length === 0) {
      mostrarToast("No hay registros para exportar.");
      return;
    }
    exportarArchivo("bitacora_muellamues.json", JSON.stringify(registros, null, 2), "application/json;charset=utf-8;");
    mostrarToast("Archivo JSON descargado");
  });

  // Guia de campo
  document.querySelectorAll(".btn-filtro").forEach((btn) => {
    btn.addEventListener("click", () => {
      filtroGuiaActual = btn.dataset.cat;
      document.querySelectorAll(".btn-filtro").forEach((b) => b.classList.toggle("activo", b === btn));
      renderGuia();
    });
  });

  // Simulador NDVI y pixel
  document.getElementById("inputNir").addEventListener("input", actualizarNDVI);
  document.getElementById("inputRojo").addEventListener("input", actualizarNDVI);
  document.getElementById("selectResolucion").addEventListener("change", dibujarSimuladorPixel);
  document.getElementById("btnReiniciarTaller").addEventListener("click", () => {
    respuestasTaller = {};
    renderTaller();
  });

  // Render inicial
  renderCaso("P1");
  renderGuia();
  actualizarNDVI();
  dibujarSimuladorPixel();
  renderTaller();

  // Monitoreo territorial
  document.querySelectorAll("[data-indice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-indice]").forEach((b) => b.classList.toggle("activo", b === btn));
      actualizarComparadorTerritorio(btn.dataset.indice);
    });
  });
  const sliderComp = document.getElementById("sliderComparador");
  if (sliderComp) {
    sliderComp.addEventListener("input", sincronizarAnchoOverlay);
  }
  window.addEventListener("resize", sincronizarAnchoOverlay);
  sincronizarAnchoOverlay();
  dibujarSerieAnual();
});
