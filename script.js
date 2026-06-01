/* ═══════════════════════════════════════════════════════
   TRANSMETRO GT — Sistema de Control Central
   DAM Corp © 2025
   script.js — Lógica principal del prototipo
═══════════════════════════════════════════════════════ */

"use strict";

/* ─────────────────────────────────────────
   DATOS FICTICIOS: Colores de líneas
───────────────────────────────────────── */
const LINEAS_COLORES = {
  "Troncal":         "#2563eb",
  "Línea Norte":     "#10b981",
  "Línea Sur":       "#f59e0b",
  "Línea Express":   "#6366f1",
  "Línea Periférica":"#ec4899"
};

/* ─────────────────────────────────────────
   DATOS FICTICIOS: Estaciones
───────────────────────────────────────── */
const estaciones = [
  { id: 1, nombre: "Centra Norte",         zona: "Zona 18", capacidad: 500, ocupacion: 320, seguridad: "Óptima",    estado: "Activa"      },
  { id: 2, nombre: "Vista Hermosa",         zona: "Zona 15", capacidad: 400, ocupacion: 180, seguridad: "Óptima",    estado: "Activa"      },
  { id: 3, nombre: "El Trébol",             zona: "Zona 11", capacidad: 600, ocupacion: 510, seguridad: "Moderada",  estado: "Activa"      },
  { id: 4, nombre: "La Aurora",             zona: "Zona 13", capacidad: 350, ocupacion: 95,  seguridad: "Óptima",    estado: "Activa"      },
  { id: 5, nombre: "Petapa Terminal",       zona: "Zona 12", capacidad: 450, ocupacion: 260, seguridad: "Óptima",    estado: "Activa"      },
  { id: 6, nombre: "El Naranjo",            zona: "Zona 4",  capacidad: 300, ocupacion: 140, seguridad: "Óptima",    estado: "Activa"      },
  { id: 7, nombre: "Zona 12 Sur",           zona: "Zona 12", capacidad: 350, ocupacion: 280, seguridad: "Alta alerta",estado: "Activa"     },
  { id: 8, nombre: "Aeropuerto La Aurora",  zona: "Zona 13", capacidad: 500, ocupacion: 190, seguridad: "Óptima",    estado: "Activa"      },
  { id: 9, nombre: "Villa Canales",         zona: "Zona 25", capacidad: 280, ocupacion: 65,  seguridad: "Óptima",    estado: "Activa"      },
  { id:10, nombre: "Calzada Aguilar Batres",zona: "Zona 12", capacidad: 380, ocupacion: 330, seguridad: "Moderada",  estado: "Activa"      },
  { id:11, nombre: "Roosevelt",             zona: "Zona 7",  capacidad: 420, ocupacion: 100, seguridad: "Óptima",    estado: "Mantenimiento"},
  { id:12, nombre: "Terminal Sur",          zona: "Zona 21", capacidad: 320, ocupacion: 50,  seguridad: "Óptima",    estado: "Activa"      },
];

/* ─────────────────────────────────────────
   DATOS FICTICIOS: Buses
───────────────────────────────────────── */
const buses = [
  { id:"TMG-001", linea:"Troncal",          capacidad:80, pasajeros:62, estado:"En Ruta"  },
  { id:"TMG-002", linea:"Troncal",          capacidad:80, pasajeros:18, estado:"En Ruta"  },
  { id:"TMG-003", linea:"Línea Norte",      capacidad:70, pasajeros:45, estado:"En Ruta"  },
  { id:"TMG-004", linea:"Línea Norte",      capacidad:70, pasajeros:10, estado:"En Espera"},
  { id:"TMG-005", linea:"Línea Sur",        capacidad:65, pasajeros:55, estado:"En Ruta"  },
  { id:"TMG-006", linea:"Línea Sur",        capacidad:65, pasajeros:30, estado:"En Ruta"  },
  { id:"TMG-007", linea:"Línea Express",    capacidad:90, pasajeros:80, estado:"En Ruta"  },
  { id:"TMG-008", linea:"Línea Express",    capacidad:90, pasajeros:14, estado:"En Espera"},
  { id:"TMG-009", linea:"Línea Periférica", capacidad:60, pasajeros:52, estado:"En Ruta"  },
  { id:"TMG-010", linea:"Línea Periférica", capacidad:60, pasajeros:9,  estado:"En Espera"},
  { id:"TMG-011", linea:"Troncal",          capacidad:80, pasajeros:40, estado:"En Ruta"  },
  { id:"TMG-012", linea:"Línea Norte",      capacidad:70, pasajeros:60, estado:"En Ruta"  },
  { id:"TMG-013", linea:"Línea Sur",        capacidad:65, pasajeros:20, estado:"En Ruta"  },
  { id:"TMG-014", linea:"Línea Express",    capacidad:90, pasajeros:45, estado:"En Ruta"  },
  { id:"TMG-015", linea:"Línea Periférica", capacidad:60, pasajeros:35, estado:"En Ruta"  },
  { id:"TMG-016", linea:"Troncal",          capacidad:80, pasajeros:72, estado:"En Ruta"  },
  { id:"TMG-017", linea:"Línea Norte",      capacidad:70, pasajeros:17, estado:"En Espera"},
  { id:"TMG-018", linea:"Línea Express",    capacidad:90, pasajeros:50, estado:"En Ruta"  },
];

/* ─────────────────────────────────────────
   DATOS FICTICIOS: Pilotos
───────────────────────────────────────── */
const pilotos = [
  { id:1,  nombre:"Carlos Enrique López Pérez",    dpi:"2901 12345 0101", tel:"5201-3456", linea:"Troncal",          turno:"Matutino",  estado:"Activo"    },
  { id:2,  nombre:"María Fernanda Ochoa García",   dpi:"2201 98765 0201", tel:"4412-8890", linea:"Línea Norte",      turno:"Vespertino",estado:"Activo"    },
  { id:3,  nombre:"Pedro Alejandro Ruiz Morales",  dpi:"1801 55432 0301", tel:"5667-2234", linea:"Línea Sur",        turno:"Matutino",  estado:"Activo"    },
  { id:4,  nombre:"Ana Lucía Barrios Molina",      dpi:"2101 77890 0401", tel:"3324-9901", linea:"Línea Express",    turno:"Nocturno",  estado:"Activo"    },
  { id:5,  nombre:"José Manuel Herrera Díaz",      dpi:"1601 44321 0501", tel:"5890-1234", linea:"Línea Periférica", turno:"Matutino",  estado:"Activo"    },
  { id:6,  nombre:"Claudia Beatriz Solís Vega",    dpi:"2501 66543 0601", tel:"4201-5678", linea:"Troncal",          turno:"Vespertino",estado:"Activo"    },
  { id:7,  nombre:"Ricardo Antonio Fuentes Lima",  dpi:"1401 22109 0701", tel:"5512-3345", linea:"Línea Norte",      turno:"Matutino",  estado:"Inactivo"  },
  { id:8,  nombre:"Gabriela Esmeralda Paz Ramos",  dpi:"2301 88765 0801", tel:"3899-2211", linea:"Línea Sur",        turno:"Vespertino",estado:"Activo"    },
  { id:9,  nombre:"Héctor Augusto Méndez Cruz",    dpi:"0901 33456 0901", tel:"5034-7788", linea:"Línea Express",    turno:"Nocturno",  estado:"Licencia"  },
  { id:10, nombre:"Silvia Esperanza Cortés Nájera",dpi:"1701 55123 1001", tel:"4678-9012", linea:"Línea Periférica", turno:"Matutino",  estado:"Activo"    },
];

/* ─────────────────────────────────────────
   DATOS FICTICIOS: Rutas/Líneas
───────────────────────────────────────── */
const rutas = [
  {
    nombre: "Troncal",
    color: "#2563eb",
    tiempo: "45 min",
    distancia: "22.4 km",
    estado: "Operativa",
    buses: 4,
    estaciones: ["Centra Norte","Vista Herm.","El Trébol","La Aurora","Petapa"],
    frecuencia: "8 min"
  },
  {
    nombre: "Línea Norte",
    color: "#10b981",
    tiempo: "30 min",
    distancia: "14.8 km",
    estado: "Operativa",
    buses: 3,
    estaciones: ["El Naranjo","Vista Herm.","Z.12 Sur"],
    frecuencia: "12 min"
  },
  {
    nombre: "Línea Sur",
    color: "#f59e0b",
    tiempo: "38 min",
    distancia: "19.1 km",
    estado: "Operativa",
    buses: 3,
    estaciones: ["Aeropuerto","La Aurora","Villa Canales"],
    frecuencia: "10 min"
  },
  {
    nombre: "Línea Express",
    color: "#6366f1",
    tiempo: "25 min",
    distancia: "18.5 km",
    estado: "Operativa",
    buses: 3,
    estaciones: ["Centra Norte","El Trébol","Petapa"],
    frecuencia: "6 min"
  },
  {
    nombre: "Línea Periférica",
    color: "#ec4899",
    tiempo: "55 min",
    distancia: "28.0 km",
    estado: "Operativa",
    buses: 3,
    estaciones: ["Roosevelt","Cal. Batres","Terminal Sur","Villa Canales"],
    frecuencia: "15 min"
  },
];

/* ═══════════════════════════════════════════════════════
   RELOJ EN TIEMPO REAL
═══════════════════════════════════════════════════════ */
function actualizarReloj() {
  const ahora = new Date();
  const h = String(ahora.getHours()).padStart(2,"0");
  const m = String(ahora.getMinutes()).padStart(2,"0");
  const s = String(ahora.getSeconds()).padStart(2,"0");
  document.getElementById("clock").textContent = `${h}:${m}:${s}`;
}
setInterval(actualizarReloj, 1000);
actualizarReloj();

/* ═══════════════════════════════════════════════════════
   NAVEGACIÓN POR SECCIONES
═══════════════════════════════════════════════════════ */
function navegarA(seccion) {
  // Ocultar todas
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));

  // Mostrar la seleccionada
  const target = document.getElementById(`sec-${seccion}`);
  if (target) target.classList.add("active");

  // Activar nav item
  const navItem = document.querySelector(`[data-section="${seccion}"]`);
  if (navItem) navItem.classList.add("active");

  // Actualizar breadcrumb
  const nombres = {
    dashboard:  "Dashboard",
    estaciones: "Estaciones",
    buses:      "Buses",
    pilotos:    "Pilotos",
    rutas:      "Rutas / GPS"
  };
  document.getElementById("pageTitle").textContent = nombres[seccion] || seccion;
  document.getElementById("pageBreadcrumb").textContent = nombres[seccion] || seccion;

  // Cerrar sidebar en móvil
  if (window.innerWidth <= 768) {
    document.getElementById("sidebar").classList.remove("open");
  }
}

// Asignar eventos de navegación
document.querySelectorAll(".nav-item[data-section]").forEach(item => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    navegarA(item.dataset.section);
  });
});

/* ═══════════════════════════════════════════════════════
   SIDEBAR TOGGLE (móvil)
═══════════════════════════════════════════════════════ */
function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
}

/* ═══════════════════════════════════════════════════════
   TOAST (notificaciones)
═══════════════════════════════════════════════════════ */
function showToast(msg, tipo = "info") {
  const iconos = { info: "fa-circle-info", warn: "fa-triangle-exclamation", error: "fa-circle-xmark", ok: "fa-circle-check" };
  const icono = iconos[tipo] || iconos.info;
  const container = document.getElementById("toastContainer");

  const toast = document.createElement("div");
  toast.className = `toast ${tipo}`;
  toast.innerHTML = `<i class="fa-solid ${icono}"></i><span>${msg}</span>`;
  container.appendChild(toast);

  // Remover automáticamente
  setTimeout(() => {
    toast.classList.add("removing");
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ═══════════════════════════════════════════════════════
   DASHBOARD: Estado de líneas
═══════════════════════════════════════════════════════ */
function renderLineasStatus() {
  const contenedor = document.getElementById("lineasStatus");
  if (!contenedor) return;

  const ocupaciones = { "Troncal":80, "Línea Norte":65, "Línea Sur":70, "Línea Express":90, "Línea Periférica":55 };

  contenedor.innerHTML = rutas.map(r => {
    const porc = ocupaciones[r.nombre] || 60;
    const color = r.color;
    return `
      <div class="linea-row">
        <span class="linea-dot" style="background:${color}"></span>
        <span class="linea-name">${r.nombre}</span>
        <span class="linea-buses"><i class="fa-solid fa-bus" style="color:${color}"></i> ${r.buses} buses</span>
        <div class="linea-bar-wrap">
          <div class="linea-bar-fill" style="width:${porc}%;background:${color}"></div>
        </div>
        <span class="badge-estado op">Operativa</span>
      </div>`;
  }).join("");
}

/* ═══════════════════════════════════════════════════════
   DASHBOARD: Alertas automáticas
═══════════════════════════════════════════════════════ */
function calcularAlertas() {
  const alertas = [];
  buses.forEach(b => {
    const porc = (b.pasajeros / b.capacidad) * 100;
    if (porc > 50) {
      alertas.push({
        tipo: "warn",
        titulo: `Bus ${b.id} supera el 50% de capacidad`,
        sub: `${b.pasajeros}/${b.capacidad} pasajeros — ${b.linea}`,
        icono: "fa-triangle-exclamation"
      });
    } else if (porc < 25) {
      alertas.push({
        tipo: "info",
        titulo: `Bus ${b.id} bajo ocupación — Espera 5 min`,
        sub: `${b.pasajeros}/${b.capacidad} pasajeros — ${b.linea}`,
        icono: "fa-clock"
      });
    }
  });
  return alertas;
}

function renderAlertas() {
  const panel   = document.getElementById("alertasPanel");
  const countEl = document.getElementById("alertCount");
  const badgeEl = document.getElementById("alertBadge");
  const alertas = calcularAlertas();

  // Actualizar contador en topbar/sidebar
  const alertCount = alertas.filter(a => a.tipo === "warn").length;
  countEl.textContent = `${alertas.length} alerta${alertas.length !== 1 ? "s" : ""}`;

  if (alertCount > 0) {
    badgeEl.textContent = alertCount;
    badgeEl.classList.add("visible");
  } else {
    badgeEl.classList.remove("visible");
  }

  if (alertas.length === 0) {
    panel.innerHTML = `<div class="no-alertas"><i class="fa-solid fa-circle-check"></i>Sin alertas activas. Sistema estable.</div>`;
    return;
  }

  panel.innerHTML = alertas.slice(0, 6).map(a => `
    <div class="alerta-item">
      <div class="alerta-icon ${a.tipo}">
        <i class="fa-solid ${a.icono}"></i>
      </div>
      <div>
        <p class="alerta-txt">${a.titulo}</p>
        <p class="alerta-sub">${a.sub}</p>
      </div>
    </div>
  `).join("");
}

/* ═══════════════════════════════════════════════════════
   MÓDULO ESTACIONES
═══════════════════════════════════════════════════════ */
function colorOcupacion(porc) {
  if (porc >= 85) return "#ef4444";
  if (porc >= 60) return "#f59e0b";
  return "#10b981";
}
function badgeSeguridad(seg) {
  if (seg === "Óptima")     return `<span class="badge green"><i class="fa-solid fa-shield-halved"></i> ${seg}</span>`;
  if (seg === "Moderada")   return `<span class="badge amber"><i class="fa-solid fa-shield"></i> ${seg}</span>`;
  if (seg === "Alta alerta")return `<span class="badge red"><i class="fa-solid fa-shield-virus"></i> ${seg}</span>`;
  return `<span class="badge gray">${seg}</span>`;
}
function badgeEstadoEst(estado) {
  if (estado === "Activa")        return `<span class="badge green"><i class="fa-solid fa-circle"></i> ${estado}</span>`;
  if (estado === "Mantenimiento") return `<span class="badge amber"><i class="fa-solid fa-wrench"></i> ${estado}</span>`;
  return `<span class="badge gray">${estado}</span>`;
}

function renderEstaciones(lista = estaciones) {
  const tbody = document.getElementById("tbodyEstaciones");
  if (!tbody) return;

  tbody.innerHTML = lista.map(e => {
    const porc  = Math.round((e.ocupacion / e.capacidad) * 100);
    const color = colorOcupacion(porc);
    return `
      <tr>
        <td style="color:var(--text-muted);font-weight:600;">${String(e.id).padStart(2,"0")}</td>
        <td><b>${e.nombre}</b></td>
        <td><span class="badge blue"><i class="fa-solid fa-location-dot"></i> ${e.zona}</span></td>
        <td><i class="fa-solid fa-users" style="color:var(--blue-elec);margin-right:5px"></i>${e.capacidad}</td>
        <td>
          <div class="occ-wrap">
            <div class="occ-bar">
              <div class="occ-fill" style="width:${porc}%;background:${color}"></div>
            </div>
            <span class="occ-txt" style="color:${color}">${porc}%</span>
          </div>
        </td>
        <td style="font-size:12px;color:var(--text-muted)">${e.ocupacion} / ${e.capacidad}</td>
        <td>${badgeSeguridad(e.seguridad)}</td>
        <td>${badgeEstadoEst(e.estado)}</td>
      </tr>`;
  }).join("");
}

function filtrarEstaciones() {
  const q = document.getElementById("buscarEstacion").value.toLowerCase();
  const filtradas = estaciones.filter(e =>
    e.nombre.toLowerCase().includes(q) || e.zona.toLowerCase().includes(q)
  );
  renderEstaciones(filtradas);
  if (filtradas.length === 0) {
    document.getElementById("tbodyEstaciones").innerHTML =
      `<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:28px">Sin resultados para "<b>${q}</b>"</td></tr>`;
  }
}

/* ═══════════════════════════════════════════════════════
   MÓDULO BUSES
═══════════════════════════════════════════════════════ */
function badgeEstadoBus(estado) {
  if (estado === "En Ruta")   return `<span class="badge green"><i class="fa-solid fa-circle"></i> ${estado}</span>`;
  if (estado === "En Espera") return `<span class="badge blue"><i class="fa-solid fa-clock"></i> ${estado}</span>`;
  return `<span class="badge gray">${estado}</span>`;
}

function renderBuses() {
  const grid = document.getElementById("busesGrid");
  if (!grid) return;

  grid.innerHTML = buses.map(b => {
    const porc    = Math.round((b.pasajeros / b.capacidad) * 100);
    const color   = LINEAS_COLORES[b.linea] || "#2563eb";
    const altaOcc = porc > 50;
    const bajaOcc = porc < 25;
    const fillColor = porc >= 75 ? "#ef4444" : porc >= 50 ? "#f97316" : porc >= 25 ? "#10b981" : "#2563eb";
    const cardClass = altaOcc ? "alerta-alta" : bajaOcc ? "alerta-baja" : "";

    let alertaHTML = "";
    if (altaOcc) {
      alertaHTML = `<div class="bus-alerta-msg high"><i class="fa-solid fa-triangle-exclamation"></i>Alta ocupación — Se recomienda despacho inmediato</div>`;
    } else if (bajaOcc) {
      alertaHTML = `<div class="bus-alerta-msg low"><i class="fa-solid fa-clock"></i>Baja ocupación — Espera mínima de 5 minutos</div>`;
    }

    return `
      <div class="bus-card ${cardClass}">
        <div class="bus-card-header">
          <span class="bus-id"><i class="fa-solid fa-bus" style="color:${color};margin-right:8px"></i>${b.id}</span>
          <span class="bus-linea-badge" style="background:${color}">${b.linea}</span>
        </div>
        <div class="bus-info">
          <div class="bus-info-item">
            <span class="bus-info-label">Capacidad</span>
            <span class="bus-info-val">${b.capacidad} pas.</span>
          </div>
          <div class="bus-info-item">
            <span class="bus-info-label">A bordo</span>
            <span class="bus-info-val">${b.pasajeros} pas.</span>
          </div>
          <div class="bus-info-item">
            <span class="bus-info-label">Ocupación</span>
            <span class="bus-info-val" style="color:${fillColor}">${porc}%</span>
          </div>
          <div class="bus-info-item">
            <span class="bus-info-label">Estado</span>
            ${badgeEstadoBus(b.estado)}
          </div>
        </div>
        <div class="bus-pasajeros-bar">
          <div class="bus-pasajeros-fill" style="width:${porc}%;background:${fillColor}"></div>
        </div>
        ${alertaHTML}
      </div>`;
  }).join("");
}

/* ═══════════════════════════════════════════════════════
   MÓDULO PILOTOS
═══════════════════════════════════════════════════════ */
function badgeEstadoPiloto(estado) {
  if (estado === "Activo")   return `<span class="badge green"><i class="fa-solid fa-circle"></i> ${estado}</span>`;
  if (estado === "Inactivo") return `<span class="badge gray"><i class="fa-solid fa-circle"></i> ${estado}</span>`;
  if (estado === "Licencia") return `<span class="badge amber"><i class="fa-solid fa-umbrella-beach"></i> ${estado}</span>`;
  return `<span class="badge gray">${estado}</span>`;
}
function iniciales(nombre) {
  const partes = nombre.split(" ");
  return (partes[0][0] + (partes[1] ? partes[1][0] : "")).toUpperCase();
}

function renderPilotos(lista = pilotos) {
  const tbody = document.getElementById("tbodyPilotos");
  if (!tbody) return;

  const color = p => LINEAS_COLORES[p.linea] || "#2563eb";

  tbody.innerHTML = lista.map(p => `
    <tr>
      <td style="color:var(--text-muted);font-weight:600;">${String(p.id).padStart(2,"0")}</td>
      <td>
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="piloto-avatar">${iniciales(p.nombre)}</div>
          <span style="font-weight:500">${p.nombre}</span>
        </div>
      </td>
      <td style="font-size:12px;color:var(--text-muted);font-family:monospace">${p.dpi}</td>
      <td><i class="fa-solid fa-phone" style="color:var(--green);margin-right:5px;font-size:11px"></i>${p.tel}</td>
      <td><span class="badge" style="background:${color(p)}1a;color:${color(p)};font-size:11px"><i class="fa-solid fa-route" style="margin-right:4px"></i>${p.linea}</span></td>
      <td><span class="badge gray"><i class="fa-regular fa-clock" style="margin-right:4px"></i>${p.turno}</span></td>
      <td>${badgeEstadoPiloto(p.estado)}</td>
      <td>
        <button class="action-btn" onclick="showToast('Perfil de ${p.nombre.split(' ')[0]} — función próximamente.','info')">
          <i class="fa-solid fa-eye"></i> Ver
        </button>
      </td>
    </tr>
  `).join("");
}

function filtrarPilotos() {
  const q = document.getElementById("buscarPiloto").value.toLowerCase();
  const filtrados = pilotos.filter(p =>
    p.nombre.toLowerCase().includes(q) || p.dpi.includes(q)
  );
  renderPilotos(filtrados);
  if (filtrados.length === 0) {
    document.getElementById("tbodyPilotos").innerHTML =
      `<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:28px">Sin resultados para "<b>${q}</b>"</td></tr>`;
  }
}

/* ═══════════════════════════════════════════════════════
   MÓDULO RUTAS / GPS
═══════════════════════════════════════════════════════ */
function renderRutas() {
  const grid = document.getElementById("rutasGrid");
  if (!grid) return;

  grid.innerHTML = rutas.map(r => {
    // Nodos de estaciones
    const estNodos = r.estaciones.map((est, i) => {
      const isLast = i === r.estaciones.length - 1;
      return `
        <div class="ruta-est-node">
          <span class="ruta-est-dot" style="box-shadow:0 0 0 2px ${r.color};background:${r.color}"></span>
          <span class="ruta-est-name">${est}</span>
          ${!isLast ? `<div class="ruta-est-line" style="background:${r.color}"></div>` : ""}
        </div>`;
    }).join("");

    return `
      <div class="ruta-card" style="--accent:${r.color}">
        <div class="ruta-card-header" style="border-top:4px solid ${r.color};margin:-22px -22px 14px;padding:16px 22px 12px;background:#fafbfd">
          <span class="ruta-nombre">${r.nombre}</span>
          <span class="badge green"><i class="fa-solid fa-circle"></i> ${r.estado}</span>
        </div>
        <div class="ruta-stats">
          <div class="ruta-stat">
            <span class="ruta-stat-label"><i class="fa-solid fa-clock" style="color:${r.color}"></i> Tiempo</span>
            <span class="ruta-stat-val">${r.tiempo}</span>
          </div>
          <div class="ruta-stat">
            <span class="ruta-stat-label"><i class="fa-solid fa-road" style="color:${r.color}"></i> Dist.</span>
            <span class="ruta-stat-val">${r.distancia}</span>
          </div>
          <div class="ruta-stat">
            <span class="ruta-stat-label"><i class="fa-solid fa-bus" style="color:${r.color}"></i> Buses</span>
            <span class="ruta-stat-val">${r.buses}</span>
          </div>
        </div>
        <div style="margin-bottom:12px">
          <span style="font-size:11px;color:var(--text-muted);font-weight:600;text-transform:uppercase;letter-spacing:.04em">Frecuencia</span>
          <span style="font-size:13px;font-weight:600;color:var(--text-primary);margin-left:8px">Cada ${r.frecuencia}</span>
        </div>
        <div>
          <span style="font-size:11px;color:var(--text-muted);font-weight:600;text-transform:uppercase;letter-spacing:.04em;display:block;margin-bottom:8px">Estaciones</span>
          <div class="ruta-estaciones">${estNodos}</div>
        </div>
      </div>`;
  }).join("");
}

/* ═══════════════════════════════════════════════════════
   ACTUALIZAR DATOS (botón refresh)
═══════════════════════════════════════════════════════ */
function refreshData() {
  // Simular pequeña variación aleatoria en pasajeros
  buses.forEach(b => {
    const delta = Math.floor(Math.random() * 10) - 5;
    b.pasajeros = Math.max(0, Math.min(b.capacidad, b.pasajeros + delta));
  });
  estaciones.forEach(e => {
    const delta = Math.floor(Math.random() * 30) - 15;
    e.ocupacion = Math.max(0, Math.min(e.capacidad, e.ocupacion + delta));
  });

  // Re-renderizar todo
  renderAll();
  showToast("Datos actualizados correctamente.", "ok");

  // Animar botón
  const btn = document.querySelector(".refresh-btn i");
  btn.style.animation = "spin .6s linear";
  setTimeout(() => btn.style.animation = "", 600);
}

/* ── Animación spin para el botón ── */
const style = document.createElement("style");
style.textContent = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
document.head.appendChild(style);

/* ═══════════════════════════════════════════════════════
   RENDER COMPLETO
═══════════════════════════════════════════════════════ */
function renderAll() {
  renderLineasStatus();
  renderAlertas();
  renderEstaciones();
  renderBuses();
  renderPilotos();
  renderRutas();
}

/* ═══════════════════════════════════════════════════════
   INICIALIZACIÓN
═══════════════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  renderAll();

  // Mostrar dashboard al inicio
  navegarA("dashboard");

  // Toast de bienvenida
  setTimeout(() => {
    showToast("Bienvenido al Centro de Control Transmetro GT.", "ok");
  }, 800);

  // Auto-refresh cada 30 segundos (silencioso)
  setInterval(() => {
    buses.forEach(b => {
      const delta = Math.floor(Math.random() * 6) - 3;
      b.pasajeros = Math.max(0, Math.min(b.capacidad, b.pasajeros + delta));
    });
    renderAlertas();
    renderBuses();
  }, 30000);
});
