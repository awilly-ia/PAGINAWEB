const TABLET_MIN_WIDTH = 768;

export function listenOnMenu() {
    document.getElementById("menu-button").addEventListener("click", toggleMenu);
    window.addEventListener("resize", resetMenu);
}

function toggleMenu() {
    const mainNav = document.getElementById("main-nav");

    if (mainNav.style.display === "flex") {
        mainNav.style.display = "none";
    } else {
        mainNav.style.display = "flex";
    }
}

function resetMenu() {
    if (window.innerWidth >= TABLET_MIN_WIDTH) {
        document.getElementById("main-nav").style.display = "";
    }
}