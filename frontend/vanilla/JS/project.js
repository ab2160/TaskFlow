const createProjectButton = document.getElementById("create-project-button");
const createProjectModal = document.getElementById("create-project");
const closeModalButton = document.getElementById("close-modal-button");
const cancelProjectButton = document.getElementById("cancel-project-button");

createProjectButton.addEventListener("click", () => {
    createProjectModal.classList.add("open");
});

closeModalButton.addEventListener("click", () => {
    createProjectModal.classList.remove("open");
});

cancelProjectButton.addEventListener("click", () => {
    createProjectModal.classList.remove("open");
});

createProjectModal.addEventListener("click", (e) => {
    if (e.target === createProjectModal) {
        createProjectModal.classList.remove("open");
    }
});

const profileAvatarButton = document.getElementById("profile-avatar-button");
const profileDropdown = document.getElementById("profile-dropdown");

profileAvatarButton.addEventListener("click", () => {
    profileDropdown.classList.toggle("open");
})

const logoutButton = document.getElementById("logout-button");

logoutButton.addEventListener("click", () => {
    logout();
    window.location.href = "login.html";
});