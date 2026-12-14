// 1. Función utilitaria para limpiar y pasar el texto a minúsculas
function normalizarTexto(texto) {
    return texto.toLowerCase().trim();
}

// 2. Función utilitaria para verificar si el texto incluye alguna palabra de una lista
function contieneAlgunaPalabra(texto, listaPalabras) {
    const textoLimpio = normalizarTexto(texto);
    return listaPalabras.some(function (palabra) {
        return textoLimpio.includes(palabra.toLowerCase());
    });
}

// 3. Función para obtener el elemento select del formulario
function obtenerSelectorAsunto() {
    return document.getElementById("asunto");
}

// 4. Función para actualizar el valor del select en el DOM
function actualizarAsunto(nuevoValor) {
    const selectAsunto = obtenerSelectorAsunto();
    if (selectAsunto) {
        selectAsunto.value = nuevoValor;
    }
}

// 5. Función coordinadora con condicionales para detectar palabras clave
function detectarTipoSolicitud(evento) {
    const textoMensaje = evento.target.value;

    if (contieneAlgunaPalabra(textoMensaje, ["encargo", "compra"])) {
        actualizarAsunto("encargo");
    } else if (contieneAlgunaPalabra(textoMensaje, ["consulta", "venta"])) {
        actualizarAsunto("consulta");
    }
}

// 6. Función de arranque que conecta el evento 'input' al textarea
function iniciarDeteccionAsunto() {
    const campoMensaje = document.getElementById("mensaje");
    if (campoMensaje) {
        campoMensaje.addEventListener("input", detectarTipoSolicitud);
    }
}

// Ejecutar al cargar el archivo
iniciarDeteccionAsunto();