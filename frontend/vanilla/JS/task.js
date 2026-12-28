const createTaskButton = document.getElementById("create-task-button");
const createTaskModal = document.getElementById("create-task");
const closeTaskModalButton = document.getElementById("close-task-modal-button");
const cancelTaskButton = document.getElementById("cancel-task-button");

const profileAvatarButton = document.getElementById("profile-avatar-button");
const profileDropdown = document.getElementById("profile-dropdown");
const logoutButton = document.getElementById("logout-button");

const resourceSidebarToggle  = document.getElementById("resource-sidebar-toggle");
const taskWorkspace = document.querySelector(".task-workspace");

createTaskButton.addEventListener("click", () =>{
    createTaskModal.classList.add("open");
});

closeTaskModalButton.addEventListener("click", () =>{
    createTaskModal.classList.remove("open");
});

cancelTaskButton.addEventListener("click", () =>{
    createTaskModal.classList.remove("open");
});

createTaskModal.addEventListener("click", (e) =>{
    if(e.target === createTaskModal){
        createTaskModal.classList.remove("open");
    }
});

profileAvatarButton.addEventListener("click", () => {
    profileDropdown.classList.toggle("open");
})

logoutButton.addEventListener("click", () => {
    logout();
    window.location.href = "login.html";
});

resourceSidebarToggle.addEventListener("click", () =>{
    taskWorkspace.classList.toggle("sidebar-collapsed");
})