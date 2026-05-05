
function verImagen(ruta) {
    const modal = document.getElementById("modalImagen");
    const img = document.getElementById("imgModal");

    modal.style.display = "block";
    img.src = ruta;
}

function cerrarImagen() {
    document.getElementById("modalImagen").style.display = "none";
}
