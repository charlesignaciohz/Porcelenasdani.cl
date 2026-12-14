// 1. Función para obtener los detalles adicionales según el título de la obra
function obtenerDetallesObra(tituloObra) {
    const tituloNormalizado = tituloObra.toLowerCase().trim();
    const tiempoDemora = "7 días hábiles";

    if (tituloNormalizado.includes("joyero")) {
        return {
            descripcion: "Plato joyero modelado y pintado a mano en porcelana fría con figura personalizada de tu mascota.",
            valorPorMascota: "$22.000 CLP por mascota",
            demora: tiempoDemora
        };
    } else if (tituloNormalizado.includes("cuadro")) {
        return {
            descripcion: "Cuadro decorativo en marco de madera con figuras en relieve y placa con nombre personalizado.",
            valorPorMascota: "$28.000 CLP por mascota",
            demora: tiempoDemora
        };
    } else {
        return {
            descripcion: "Obra artesanal elaborada 100% a mano en porcelana fría a partir de fotografías de tu mascota.",
            valorPorMascota: "$25.000 CLP por mascota",
            demora: tiempoDemora
        };
    }
}

// 2. Función que crea e inserta la estructura HTML del modal en el DOM (Indicador 8)
function crearModalEnDOM() {
    if (document.getElementById("modal-detalle-obra")) {
        return;
    }

    const modalHTML = `
        <div id="modal-detalle-obra" class="modal fade show" tabindex="-1" style="display: none; background-color: rgba(0, 0, 0, 0.6);" aria-modal="true" role="dialog">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content border-0 rounded-4 shadow">
                    <div class="modal-header border-0 pb-0">
                        <h5 id="modal-titulo-obra" class="modal-title fw-bold">Detalle de la obra</h5>
                        <button type="button" id="btn-cerrar-x-modal" class="btn-close" aria-label="Cerrar"></button>
                    </div>
                    <div class="modal-body text-center pt-2">
                        <img id="modal-imagen-obra" src="" alt="Vista ampliada" class="img-fluid rounded-3 mb-3" style="max-height: 260px; object-fit: contain;">
                        <p id="modal-descripcion-obra" class="text-muted mb-3" style="font-size: 15px;"></p>
                        <div class="p-3 rounded-3 text-start" style="background-color: rgb(236, 231, 220);">
                            <p class="mb-1" style="font-size: 15px; text-align: left;">
                                <strong>Valor por mascota:</strong> <span id="modal-valor-obra"></span>
                            </p>
                            <p class="mb-0" style="font-size: 15px; text-align: left;">
                                <strong>Tiempo de demora por pedido:</strong> <span id="modal-demora-obra"></span>
                            </p>
                        </div>
                    </div>
                    <div class="modal-footer border-0 pt-0">
                        <button type="button" id="btn-cerrar-modal" class="btn-enviar">Cerrar</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", modalHTML);
}

// 3. Función para rellenar el contenido del modal con los datos de la tarjeta seleccionada
function cargarContenidoModal(titulo, rutaImagen) {
    const detalles = obtenerDetallesObra(titulo);

    document.getElementById("modal-titulo-obra").textContent = titulo;
    document.getElementById("modal-imagen-obra").src = rutaImagen;
    document.getElementById("modal-descripcion-obra").textContent = detalles.descripcion;
    document.getElementById("modal-valor-obra").textContent = detalles.valorPorMascota;
    document.getElementById("modal-demora-obra").textContent = detalles.demora;
}

// 4. Función para hacer visible el modal en pantalla
function abrirModalObra(titulo, rutaImagen) {
    crearModalEnDOM();
    cargarContenidoModal(titulo, rutaImagen);

    const modal = document.getElementById("modal-detalle-obra");
    modal.style.display = "block";
}

// 5. Función para vincular el evento 'click' a cada tarjeta de la galería
function asignarEventosTarjetas() {
    const tarjetas = document.querySelectorAll(".tarjeta-obra");

    tarjetas.forEach(function (tarjeta) {
        tarjeta.style.cursor = "pointer";

        tarjeta.addEventListener("click", function (evento) {
            // Evita abrir el modal si el usuario presionó un botón de eliminar dentro de la tarjeta
            if (evento.target.closest(".btn-eliminar-obra")) {
                return;
            }

            const imagen = tarjeta.querySelector("img");
            const tituloElemento = tarjeta.querySelector(".titulo-obra");

            const rutaImagen = imagen ? imagen.getAttribute("src") : "";
            const titulo = tituloElemento ? tituloElemento.textContent.trim() : "Obra Porcelanasdani";

            abrirModalObra(titulo, rutaImagen);
        });
    });
}

// 6. Función de inicialización del módulo
function iniciarModalGaleria() {
    crearModalEnDOM();
    asignarEventosTarjetas();
}

// Ejecutar al cargar el archivo
iniciarModalGaleria();