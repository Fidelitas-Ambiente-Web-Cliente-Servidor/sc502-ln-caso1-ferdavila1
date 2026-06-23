const menu = [
  { nombre: 'Bruschetta Clásica', descripcion: 'Pan tostado con tomate y albahaca fresca', precio: 4500, categoria: 'Entrada' },
  { nombre: 'Tabla de Quesos', descripcion: 'Selección de quesos importados con mermelada', precio: 7800, categoria: 'Entrada' },
  { nombre: 'Lomo al Vino Tinto', descripcion: 'Lomo de res en reducción de vino tinto', precio: 15500, categoria: 'Plato Fuerte' },
  { nombre: 'Pasta Carbonara', descripcion: 'Pasta con tocino, huevo y queso parmesano', precio: 10200, categoria: 'Plato Fuerte' },
  { nombre: 'Salmón a la Plancha', descripcion: 'Filete de salmón con vegetales', precio: 13800, categoria: 'Plato Fuerte' },
  { nombre: 'Tiramisú', descripcion: 'Postre italiano', precio: 5200, categoria: 'Postre' },
  { nombre: 'Cheesecake de Maracuyá', descripcion: 'Postre cremoso', precio: 4800, categoria: 'Postre' }
];

let reservas = [];

/* ================= MENU ================= */
function renderMenu(lista = menu) {

  const contenedor = document.getElementById("contenedor-menu");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  lista.forEach(plato => {

    const col = document.createElement("div");
    col.classList.add("col-md-4", "mb-3");

    const card = document.createElement("div");
    card.classList.add("card-plato");

    card.innerHTML = `
      <h5>${plato.nombre}</h5>
      <p>${plato.descripcion}</p>
      <p>₡${plato.precio}</p>
      <p>${plato.categoria}</p>
    `;

    col.appendChild(card);
    contenedor.appendChild(col);
  });
}

/* ================= FILTRO ================= */
function filtrarCategoria(categoria, event) {

  const botones = document.querySelectorAll("button");
  botones.forEach(b => b.classList.remove("active-filter"));

  if (event) event.target.classList.add("active-filter");

  const filtrados = categoria === "Todos"
    ? menu
    : menu.filter(p => p.categoria === categoria);

  renderMenu(filtrados);
}

/* ================= VALIDACIÓN (ARREGLADA) ================= */
function validarFormulario() {

  let valido = true;

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const fecha = document.getElementById("fecha").value;
  const personas = Number(document.getElementById("personas").value);
  const btn = document.getElementById("btnReservar");

  document.getElementById("errorNombre").textContent = "";
  document.getElementById("errorCorreo").textContent = "";
  document.getElementById("errorFecha").textContent = "";
  document.getElementById("errorPersonas").textContent = "";

  const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]{5,}$/;
  if (!regexNombre.test(nombre)) {
    document.getElementById("errorNombre").textContent = "Nombre inválido";
    valido = false;
  }

  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexCorreo.test(correo)) {
    document.getElementById("errorCorreo").textContent = "Correo inválido";
    valido = false;
  }

  /* ================= FECHA ARREGLADA ================= */
  const hoy = new Date();
  hoy.setHours(0,0,0,0);

  if (!fecha) {
    document.getElementById("errorFecha").textContent = "Fecha requerida";
    valido = false;
  } else {
    const fechaIngresada = new Date(fecha + "T00:00:00");

    if (fechaIngresada < hoy) {
      document.getElementById("errorFecha").textContent = "No puede ser fecha pasada";
      valido = false;
    }
  }

  if (isNaN(personas) || personas < 1 || personas > 20) {
    document.getElementById("errorPersonas").textContent = "1 a 20 personas";
    valido = false;
  }

  btn.disabled = !valido;

  return valido;
}

/* ================= RESERVA ================= */
function agregarReserva() {

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const fecha = document.getElementById("fecha").value;
  const hora = document.getElementById("hora").value;
  const personas = Number(document.getElementById("personas").value);

  const tabla = document.getElementById("tablaReservas");

  const fila = document.createElement("tr");
  fila.classList.add("fila-reserva");

  if (personas >= 6) fila.classList.add("resaltado");

  fila.innerHTML = `
    <td>${nombre}</td>
    <td>${correo}</td>
    <td>${fecha}</td>
    <td>${hora}</td>
    <td>${personas}</td>
  `;

  tabla.appendChild(fila);

  reservas.push({ nombre, correo, fecha, hora, personas });

  actualizarResumen();

  document.getElementById("form-reserva").reset();
  document.getElementById("btnReservar").disabled = true;
}

/* ================= RESUMEN ================= */
function actualizarResumen() {

  const resumen = document.getElementById("resumen");

  let total = reservas.length;
  let totalPersonas = 0;
  let max = 0;

  reservas.forEach(r => {
    totalPersonas += r.personas;
    if (r.personas > max) max = r.personas;
  });

  resumen.innerHTML = `
    <h3>Resumen</h3>
    <p>Total reservas: ${total}</p>
    <p>Total personas: ${totalPersonas}</p>
    <p>Mayor reserva: ${max}</p>
  `;
}

/* ================= INICIO ================= */
document.addEventListener("DOMContentLoaded", () => {

  renderMenu();

  const form = document.getElementById("form-reserva");

  form.addEventListener("submit", e => {
    e.preventDefault();

    if (validarFormulario()) {
      agregarReserva();
    }
  });

  ["nombre", "correo", "fecha", "personas"].forEach(id => {
    document.getElementById(id).addEventListener("input", validarFormulario);
  });

});