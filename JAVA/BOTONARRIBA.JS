window.addEventListener("scroll", function () {
    let boton = document.getElementById("btnArriba");

    if (window.scrollY > 300) {
        boton.classList.add("show");
    } else {
        boton.classList.remove("show");
    }
});

function volverArriba() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}