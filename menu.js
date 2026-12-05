"use strict";

const menuTabs = document.querySelector("[data-menu-tabs]");
const menuTabButtons = Array.from(document.querySelectorAll("[data-menu-tab]"));
const menuPanels = Array.from(document.querySelectorAll("[data-menu-panel]"));

if (menuTabs && menuTabButtons.length && menuPanels.length) {
    const activateMenuTab = (selectedTab) => {
        const selectedCategory = selectedTab.dataset.menuTab;

        menuTabButtons.forEach((tab) => {
            const isSelected = tab === selectedTab;
            tab.setAttribute("aria-selected", String(isSelected));
            tab.tabIndex = isSelected ? 0 : -1;
        });

        menuPanels.forEach((panel) => {
            panel.hidden = panel.dataset.menuPanel !== selectedCategory;
        });
    };

    menuTabs.hidden = false;
    activateMenuTab(
        menuTabButtons.find((tab) => tab.getAttribute("aria-selected") === "true")
            || menuTabButtons[0]
    );

    menuTabs.addEventListener("click", (event) => {
        const selectedTab = event.target.closest("[data-menu-tab]");

        if (selectedTab && menuTabs.contains(selectedTab)) {
            activateMenuTab(selectedTab);
        }
    });

    menuTabs.addEventListener("keydown", (event) => {
        const currentIndex = menuTabButtons.indexOf(document.activeElement);

        if (currentIndex === -1) {
            return;
        }

        let nextIndex = currentIndex;

        if (event.key === "ArrowRight") {
            nextIndex = (currentIndex + 1) % menuTabButtons.length;
        } else if (event.key === "ArrowLeft") {
            nextIndex = (currentIndex - 1 + menuTabButtons.length) % menuTabButtons.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = menuTabButtons.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        menuTabButtons[nextIndex].focus();
        activateMenuTab(menuTabButtons[nextIndex]);
    });
}
