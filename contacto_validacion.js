// 1. Función para obtener y limpiar los valores del formulario
function obtenerDatosFormulario() {
    return {
        nombre: document.getElementById("nombre").value.trim(),
        correo: document.getElementById("correo").value.trim(),
        asunto: document.getElementById("asunto").value.trim(),
        mensaje: document.getElementById("mensaje").value.trim()
    };
}

// 2. Función utilitaria para verificar si un campo está vacío
function estaVacio(valor) {
    return valor === "";
}

// 3. Función para validar que el correo tenga una estructura básica válida
function esCorreoValido(correo) {
    const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return expresionCorreo.test(correo);
}

// 4. Función para marcar visualmente un campo con error o limpiarlo (Manipulación del DOM)
function marcarEstadoCampo(idCampo, esValido) {
    const elemento = document.getElementById(idCampo);
    if (!esValido) {
        elemento.style.borderColor = "#dc3545"; // Borde rojo si hay error
    } else {
        elemento.style.borderColor = "#dcdcdc"; // Borde normal si está correcto
    }
}

// 5. Función principal que coordina todas las validaciones al enviar
function validarFormularioCompleto(evento) {
    const datos = obtenerDatosFormulario();
    let formularioValido = true;

    // Validar Nombre
    if (estaVacio(datos.nombre)) {
        marcarEstadoCampo("nombre", false);
        formularioValido = false;
    } else {
        marcarEstadoCampo("nombre", true);
    }

    // Validar Correo (que no esté vacío y tenga formato válido)
    if (estaVacio(datos.correo) || !esCorreoValido(datos.correo)) {
        marcarEstadoCampo("correo", false);
        formularioValido = false;
    } else {
        marcarEstadoCampo("correo", true);
    }

    // Validar Asunto
    if (estaVacio(datos.asunto)) {
        marcarEstadoCampo("asunto", false);
        formularioValido = false;
    } else {
        marcarEstadoCampo("asunto", true);
    }

    // Validar Mensaje
    if (estaVacio(datos.mensaje)) {
        marcarEstadoCampo("mensaje", false);
        formularioValido = false;
    } else {
        marcarEstadoCampo("mensaje", true);
    }

    // Si algún campo falló, detenemos el envío del formulario
    if (!formularioValido) {
        evento.preventDefault();
    }
}

// 6. Función de inicialización para conectar el evento 'submit'
function iniciarValidacionContacto() {
    const formulario = document.querySelector(".formulario-contacto");
    if (formulario) {
        formulario.addEventListener("submit", validarFormularioCompleto);
    }
}

// Arrancamos el script al cargar el archivo
iniciarValidacionContacto();