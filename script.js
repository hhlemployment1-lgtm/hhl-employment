document.addEventListener("DOMContentLoaded", function () {
    console.log("HHL Employment website loaded successfully!");

    const menuButton = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (menuButton && navMenu) {
        menuButton.addEventListener("click", function () {
            navMenu.classList.toggle("active");
        });
    }
});