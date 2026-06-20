
// Espera a que el DOM este cargado antes de ejecutar
document.addEventListener("DOMContentLoaded", () => {
    const tooltipTriggerList = document.querySelectorAll(
        '[data-bs-toggle="tooltip"]'
    );

    tooltipTriggerList.forEach((el) => {
        new bootstrap.Tooltip(el);
    });

    const navLinks = document.querySelectorAll("#mainNav .nav-link");
    const navCollapse = document.getElementById("mainNav");

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            // Solo cerrar si el menu esta abierto (mobile)
            if (navCollapse.classList.contains("show")) {
                const collapse = bootstrap.Collapse.getInstance(navCollapse);
                if (collapse) {
                    collapse.hide();
                }
            }
        });
    });
});
