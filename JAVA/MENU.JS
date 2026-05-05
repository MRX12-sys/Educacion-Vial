document.addEventListener("DOMContentLoaded", function() {
    const menuToggle = document.getElementById("mobile-menu");
    const navMenu = document.getElementById("nav-menu");

    menuToggle.addEventListener("click", function() {
        // Intercambia la clase 'active' para mostrar/ocultar
        navMenu.classList.toggle("active");
    });
});
