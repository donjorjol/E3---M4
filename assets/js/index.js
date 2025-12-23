// Selección de elementos
const imagenPrincipal = document.querySelector('#imagen-principal');
const thumbnails = document.querySelectorAll('.thumbnail');
const contenedorPrincipal = document.querySelector('#imagen-principal-container');

// Llamar el pie de foto
let pieDeFoto = document.querySelector('#pie-de-foto');
if (!pieDeFoto) {
    pieDeFoto = document.createElement('p');
    pieDeFoto.id = 'pie-de-foto';
    contenedorPrincipal.appendChild(pieDeFoto);
}

// Función para convertir una URL pequeña en una grande
function obtenerUrlGrande(urlPequena) {
    // Reemplaza w=200 (o cualquier otro ancho pequeño) por w=1200
    return urlPequena.replace(/w=\d+/, 'w=1200');
}

thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', function () {
        // Obtener la versión grande de la imagen
        const urlPequena = this.src;
        const nuevaImagenSrc = obtenerUrlGrande(urlPequena);
        const textoDescripcion = this.alt || 'Sin descripción';
        console.log('URL cargada en imagen principal:', nuevaImagenSrc);

        // Actualizar imagen y descripción
        imagenPrincipal.src = nuevaImagenSrc;
        imagenPrincipal.alt = textoDescripcion;

        // Actualizar pie de foto
        pieDeFoto.textContent = textoDescripcion;
    });
});