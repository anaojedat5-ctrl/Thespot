"use strict";

const navigationToggle = document.querySelector(".nav-toggle");
const primaryNavigation = document.querySelector("#navegacion-principal");

if (navigationToggle && primaryNavigation) {
    const mobileViewport = window.matchMedia("(max-width: 768px)");
    let isNavigationOpen = false;

    const updateNavigation = () => {
        const isMobile = mobileViewport.matches;
        navigationToggle.hidden = !isMobile;
        primaryNavigation.hidden = isMobile && !isNavigationOpen;
        navigationToggle.setAttribute("aria-expanded", String(isMobile && isNavigationOpen));
        navigationToggle.setAttribute(
            "aria-label",
            isNavigationOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
        );
    };

    navigationToggle.addEventListener("click", () => {
        isNavigationOpen = !isNavigationOpen;
        updateNavigation();
    });

    primaryNavigation.addEventListener("click", (event) => {
        if (event.target.closest("a") && mobileViewport.matches) {
            isNavigationOpen = false;
            updateNavigation();
        }
    });

    primaryNavigation.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isNavigationOpen) {
            isNavigationOpen = false;
            updateNavigation();
            navigationToggle.focus();
        }
    });

    const handleViewportChange = () => {
        isNavigationOpen = false;
        updateNavigation();
    };

    if (mobileViewport.addEventListener) {
        mobileViewport.addEventListener("change", handleViewportChange);
    } else {
        mobileViewport.addListener(handleViewportChange);
    }

    updateNavigation();
}
