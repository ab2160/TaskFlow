const createTaskButton = document.getElementById("create-task-button");
const createTaskModal = document.getElementById("create-task");
const closeTaskModalButton = document.getElementById("close-task-modal-button");
const cancelTaskButton = document.getElementById("cancel-task-button");

const profileAvatarButton = document.getElementById("profile-avatar-button");
const profileDropdown = document.getElementById("profile-dropdown");
const logoutButton = document.getElementById("logout-button");

const sidebarContainer = document.getElementById("sidebar-container");
const resourceSidebarToggle = document.getElementById("resource-sidebar-toggle");
const closeSidebarButton = document.getElementById("close-sidebar-button");
const resourceBackdrop = document.getElementById("resource-backdrop");

const teamChatPanel = document.getElementById("team-chat-panel");
const chatBubbleButton = document.getElementById("chat-bubble-button");
const closeChatFullscreenButton = document.getElementById("close-chat-fullscreen-button");

createTaskButton.addEventListener("click", () => {
    createTaskModal.classList.add("open");
});

closeTaskModalButton.addEventListener("click", () => {
    createTaskModal.classList.remove("open");
});

cancelTaskButton.addEventListener("click", () => {
    createTaskModal.classList.remove("open");
});

createTaskModal.addEventListener("click", (e) => {
    if (e.target === createTaskModal) {
        createTaskModal.classList.remove("open");
    }
});

profileAvatarButton.addEventListener("click", () => {
    profileDropdown.classList.toggle("open");
});

logoutButton.addEventListener("click", () => {
    logout();
    window.location.href = "login.html";
});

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

function setChatFullscreen(open) {
    teamChatPanel.classList.toggle("fullscreen", open);
    chatBubbleButton.setAttribute("aria-expanded", String(open));
    chatBubbleButton.hidden = open;
}

chatBubbleButton.addEventListener("click", () => setChatFullscreen(true));
closeChatFullscreenButton.addEventListener("click", () => setChatFullscreen(false));

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (teamChatPanel.classList.contains("fullscreen")) {
            setChatFullscreen(false);
        }
        if (sidebarContainer.classList.contains("open")) {
            setSidebarOpen(false);
        }
    }
});