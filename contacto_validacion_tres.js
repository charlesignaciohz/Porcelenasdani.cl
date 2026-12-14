// 1. Función para crear o recuperar el contenedor visual de mensajes en el DOM
function obtenerContenedorMensaje() {
    let contenedor = document.getElementById("mensaje-estado-formulario");

    if (!contenedor) {
        const formulario = document.querySelector(".formulario-contacto");
        contenedor = document.createElement("div");
        contenedor.id = "mensaje-estado-formulario";
        contenedor.className = "mt-3";
        formulario.appendChild(contenedor);
    }

    return contenedor;
}

// 2. Función utilitaria para verificar si los datos del formulario son válidos
function formularioEsValido() {
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const asunto = document.getElementById("asunto").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();
    const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return (
        nombre !== "" &&
        correo !== "" &&
        patronCorreo.test(correo) &&
        asunto !== "" &&
        mensaje !== ""
    );
}

// 3. Función para mostrar un mensaje de error en pantalla (alerta roja Bootstrap)
function mostrarMensajeError(textoError) {
    const contenedor = obtenerContenedorMensaje();
    contenedor.innerHTML = `
        <div class="alert alert-danger py-2 mb-0" role="alert">
            ${textoError}
        </div>
    `;
}

// 4. Función para mostrar un mensaje de éxito en pantalla (alerta verde Bootstrap)
function mostrarMensajeExito(textoExito) {
    const contenedor = obtenerContenedorMensaje();
    contenedor.innerHTML = `
        <div class="alert alert-success py-2 mb-0" role="alert">
            ${textoExito}
        </div>
    `;
}

// 5. Función coordinadora que decide qué mensaje mostrar al enviar el formulario
function gestionarConfirmacionEnvio(evento) {
    evento.preventDefault(); // Evita recargar la página para mostrar el mensaje en pantalla

    if (formularioEsValido()) {
        const nombreUsuario = document.getElementById("nombre").value.trim();
        mostrarMensajeExito(
            `¡Gracias, ${nombreUsuario}! Tu solicitud fue enviada correctamente.`
        );
        evento.target.reset(); // Limpia los campos tras el envío exitoso
    } else {
        mostrarMensajeError(
            "Error en el formulario: revisa que todos los campos estén completos y el correo sea válido."
        );
    }
}

// 6. Función de arranque que conecta el evento 'submit'
function iniciarMensajesConfirmacion() {
    const formulario = document.querySelector(".formulario-contacto");
    if (formulario) {
        formulario.addEventListener("submit", gestionarConfirmacionEnvio);
    }
}

// Ejecutar al cargar el archivo
iniciarMensajesConfirmacion();