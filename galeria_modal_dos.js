// 1. Función para obtener la referencia del modal en el DOM
function obtenerModalDetalle() {
    return document.getElementById("modal-detalle-obra");
}

// 2. Función utilitaria para verificar si el modal está visible actualmente
function estaModalAbierto() {
    const modal = obtenerModalDetalle();
    return modal !== null && modal.style.display === "block";
}

// 3. Función principal que oculta la ventana modal
function cerrarModalObra() {
    const modal = obtenerModalDetalle();
    if (modal) {
        modal.style.display = "none";
    }
}

// 4. Función para cerrar el modal si el usuario hace clic en el fondo oscuro exterior
function manejarClicFondoModal(evento) {
    const modal = obtenerModalDetalle();
    if (evento.target === modal) {
        cerrarModalObra();
    }
}

// 5. Función para cerrar el modal si el usuario presiona la tecla Escape
function manejarTeclaEscape(evento) {
    if (evento.key === "Escape" && estaModalAbierto()) {
        cerrarModalObra();
    }
}

// 6. Función de inicialización que conecta todos los eventos de cierre
function iniciarCierreModal() {
    const botonCerrarX = document.getElementById("btn-cerrar-x-modal");
    const botonCerrarInferior = document.getElementById("btn-cerrar-modal");
    const modal = obtenerModalDetalle();

    if (botonCerrarX) {
        botonCerrarX.addEventListener("click", cerrarModalObra);
    }

    if (botonCerrarInferior) {
        botonCerrarInferior.addEventListener("click", cerrarModalObra);
    }

    if (modal) {
        modal.addEventListener("click", manejarClicFondoModal);
    }

    document.addEventListener("keydown", manejarTeclaEscape);
}

// Ejecutar al cargar el archivo
iniciarCierreModal();