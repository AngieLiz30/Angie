/* ====================================
   CLASE 01. JAVASCRPT PARA NAVEGACION
   ===================================*/

// Esperamos a que el Dom este completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // TOGGLE DEL MENU HAMBURGUESA
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click',function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    // CERRAR MENU AL HACER CLIK EN UN ENLACE
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
});