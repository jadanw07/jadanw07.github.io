document.addEventListener("DOMContentLoaded", function () { 
    const hamburger = document.querySelector(".hamburger");
    const mobileMenu = document.querySelector(".mobile-menu");
    const closeMenu = document.querySelector(".close-menu");

    hamburger.addEventListener("click", function () {
        mobileMenu.showModal();
    });

    closeMenu.addEventListener("click", function () {
        mobileMenu.classList.add("closing");

        mobileMenu.addEventListener("animationend", function () {
            mobileMenu.close();
            mobileMenu.classList.remove("closing");
        }, { once: true });
    });
});