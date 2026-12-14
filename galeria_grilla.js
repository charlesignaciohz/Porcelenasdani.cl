// 1. Función para crear el botón HTML de eliminar (Indicador 8: agrega HTML con JS)
function crearBotonEliminar() {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = "Eliminar";
    boton.className = "btn btn-sm btn-outline-danger mt-2 btn-eliminar-obra";
    return boton;
}

// 2. Función para verificar si la grilla quedó sin obras y mostrar un aviso
function verificarGrillaVacia() {
    const tarjetasRestantes = document.querySelectorAll(".tarjeta-obra");
    const contenedorGrilla = document.querySelector(".cuadricula-dos-por-fila");

    if (tarjetasRestantes.length === 0 && contenedorGrilla) {
        contenedorGrilla.innerHTML = `
            <div class="col-12 text-center py-4">
                <p class="text-muted mb-0">No quedan obras en la galería. Recarga la página para restaurarlas.</p>
            </div>
        `;
    }
}

// 3. Función que elimina la columna completa de la grilla en el DOM (Indicador 4)
function eliminarTarjetaDeGrilla(tarjeta) {
    const columnaContenedora = tarjeta.closest(".col");
    if (columnaContenedora) {
        columnaContenedora.remove();
    } else {
        tarjeta.remove();
    }
    verificarGrillaVacia();
}

// 4. Función manejadora del evento 'click' en el botón eliminar (Indicador 9)
function manejarClicEliminar(evento) {
    evento.stopPropagation(); // Evita que el clic suba a la tarjeta y abra el modal
    const tarjeta = evento.currentTarget.closest(".tarjeta-obra");

    if (tarjeta) {
        eliminarTarjetaDeGrilla(tarjeta);
    }
}

// 5. Función para insertar el botón dentro de cada tarjeta de la galería
function agregarBotonesATarjetas() {
    const tarjetas = document.querySelectorAll(".tarjeta-obra");

    tarjetas.forEach(function (tarjeta) {
        // Evita duplicar botones si la función se ejecuta más de una vez
        if (!tarjeta.querySelector(".btn-eliminar-obra")) {
            const botonEliminar = crearBotonEliminar();
            botonEliminar.addEventListener("click", manejarClicEliminar);
            tarjeta.appendChild(botonEliminar);
        }
    });
}

// 6. Función de inicialización del módulo
function iniciarEliminacionGaleria() {
    agregarBotonesATarjetas();
}

// Ejecutar al cargar el archivo
iniciarEliminacionGaleria();