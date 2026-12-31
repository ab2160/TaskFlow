export function initializeTaskSidebar() {
    const sidebarContainer = document.getElementById("sidebar-container");
    const resourceSidebarToggle = document.getElementById("resource-sidebar-toggle");
    const closeSidebarButton = document.getElementById("close-sidebar-button");
    const resourceBackdrop = document.getElementById("resource-backdrop");

    function setSidebarOpen(open) {
        sidebarContainer.classList.toggle("open", open);
        resourceBackdrop.hidden = !open;
        resourceSidebarToggle.setAttribute("aria-expanded", String(open));
        resourceSidebarToggle.hidden = open;
    }

    resourceSidebarToggle.addEventListener("click", () => {
        const isOpen = sidebarContainer.classList.contains("open");
        setSidebarOpen(!isOpen);
    });

    closeSidebarButton.addEventListener("click", () => setSidebarOpen(false));
    resourceBackdrop.addEventListener("click", () => setSidebarOpen(false));

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && sidebarContainer.classList.contains("open")) {
            setSidebarOpen(false);
        }
    });
}