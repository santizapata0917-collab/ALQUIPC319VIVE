const PRECIO = 35000;

const nombre = document.getElementById("nombre");
const telefono = document.getElementById("telefono");
const email = document.getElementById("email");
const btnCliente = document.getElementById("btnCliente");
const msgCliente = document.getElementById("msgCliente");

const btnFactura = document.getElementById("btnFactura");
const msgAlquiler = document.getElementById("msgAlquiler");

const seccionCliente = document.getElementById("cliente");
const seccionAlquiler = document.getElementById("alquiler");
const seccionFactura = document.getElementById("factura");

const resultado = document.getElementById("resultado");


// GENERADO CON IA Validar inputs
function validarInput(input, regex) {
    if (regex.test(input.value)) {
        input.classList.add("valido");
        input.classList.remove("invalido");
        return true;
    } else {
        input.classList.add("invalido");
        input.classList.remove("valido");
        return false;
    }
}

// Generar ID cliente
function generarID() {
    return "ALQ-" + Math.floor(Math.random() * 9000 + 1000);
}


/* =====================================================
   VALIDACIÓN EN TIEMPO REAL
===================================================== */

nombre.oninput = () =>
    validarInput(nombre, /^[A-Za-zÁÉÍÓÚñÑ ]+$/);

telefono.oninput = () =>
    validarInput(telefono, /^[0-9]{7,15}$/);

email.oninput = () =>
    validarInput(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);


/* =====================================================
   PASAR A SECCIÓN ALQUILER
===================================================== */

btnCliente.onclick = () => {

    const datosValidos =
        validarInput(nombre, /^[A-Za-zÁÉÍÓÚñÑ ]+$/) &&
        validarInput(telefono, /^[0-9]{7,15}$/) &&
        validarInput(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);

    if (datosValidos) {
        seccionCliente.classList.add("oculto");
        seccionAlquiler.classList.remove("oculto");
        msgCliente.textContent = "";
    } else {
        msgCliente.textContent = "Complete correctamente los datos";
        msgCliente.className = "mensaje error";
    }
};


/* =====================================================
   GENERAR FACTURA
===================================================== */

btnFactura.onclick = () => {

    // Obtener datos
    const equipos = +document.getElementById("equipos").value;
    const dias = +document.getElementById("dias").value;
    const extra = +document.getElementById("diasAdicionales").value; // ✅ corregido
    const tipo = document.getElementById("tipo").value;


    /* ================= VALIDACIONES ================= */

    if (equipos < 2 || equipos > 15) {
        msgAlquiler.textContent = "Debe alquilar entre 2 y 15 equipos";
        msgAlquiler.className = "mensaje error";
        return;
    }

    if (dias < 1 || dias > 30) {
        msgAlquiler.textContent = "Los días iniciales deben estar entre 1 y 30";
        msgAlquiler.className = "mensaje error";
        return;
    }

    if (extra < 0 || extra > 15) {
        msgAlquiler.textContent = "Los días adicionales no pueden superar 15";
        msgAlquiler.className = "mensaje error";
        return;
    }

    if (!tipo) {
        msgAlquiler.textContent = "Seleccione el tipo de alquiler";
        msgAlquiler.className = "mensaje error";
        return;
    }

    msgAlquiler.textContent = "";


    /* ================= CÁLCULO ================= */

    let total = (equipos * (dias + extra)) * PRECIO;

    // Descuento por días extra (máx 10%)
    const descExtra = Math.min(extra * 0.02, 0.10);
    total -= total * descExtra;

    let ajuste = "Sin ajustes";

    if (tipo === "fuera") {
        total += total * 0.05;
        ajuste = "Incremento 5% por domicilio";
    }

    if (tipo === "establecimiento") {
        total -= total * 0.05;
        ajuste = "Descuento 5% en establecimiento";
    }


    /* ================= FACTURA ================= */

    const facturaHTML = `
        <p><strong>ID Cliente:</strong> ${generarID()}</p>
        <p><strong>Cliente:</strong> ${nombre.value}</p>
        <p><strong>Teléfono:</strong> ${telefono.value}</p>
        <p><strong>Correo:</strong> ${email.value}</p>
        <hr>
        <p><strong>Equipos:</strong> ${equipos}</p>
        <p><strong>Días iniciales:</strong> ${dias}</p>
        <p><strong>Días adicionales:</strong> ${extra}</p>
        <p><strong>Ajuste:</strong> ${ajuste}</p>
        <hr>
        <h3>Total: $${total.toLocaleString()}</h3>
        <p>Factura digital ecológica enviada por correo.</p>
    `;

    resultado.innerHTML = facturaHTML;

    seccionAlquiler.classList.add("oculto");
    seccionFactura.classList.remove("oculto");
};