function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // quita acentos
        .replace(/[.,;:¡!¿?()"]/g, "") // quita signos
        .trim();
}

function esParecido(palabra1, palabra2) {

    if (palabra1.includes(palabra2)) return true;

    let errores = 0;
    let largo = Math.max(palabra1.length, palabra2.length);

    for (let i = 0; i < largo; i++) {
        if (palabra1[i] !== palabra2[i]) {
            errores++;
        }
    }

    return errores <= 2; // permite hasta 2 errores
}

function buscar() {

    let input = document.getElementById("searchInput").value;

    if (input.trim() === "") {
        alert("Escribe una palabra para buscar");
        return;
    }

    let palabraBusqueda = normalizarTexto(input);

    let elementos = document.querySelectorAll("h1, h2, h3, p, span, a");

    let encontrado = false;

    elementos.forEach(function (elemento) {

        let textoElemento = normalizarTexto(elemento.textContent);

        let palabras = textoElemento.split(" ");

        palabras.forEach(function (palabra) {

            if (esParecido(palabra, palabraBusqueda)) {

                elemento.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                elemento.style.backgroundColor = "yellow";

                setTimeout(() => {
                    elemento.style.backgroundColor = "";
                }, 3000);

                encontrado = true;
            }

        });

    });

    if (!encontrado) {
        alert("No se encontró la palabra en la página");
    }
}

document.getElementById("searchInput").addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        buscar();
    }
});

