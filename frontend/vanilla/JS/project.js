const createProjectButton = document.getElementById("create-project-button");
const createProjectModal = document.getElementById("create-project");
const closeModalButton = document.getElementById("close-modal-button");
const cancelProjectButton = document.getElementById("cancel-project-button");

createProjectButton.addEventListener("click", () =>{
    createProjectModal.classList.add("open");
});

closeModalButton.addEventListener("click", () =>{
    createProjectModal.classList.remove("open");
});

cancelProjectButton.addEventListener("click", () =>{
    createProjectModal.classList.remove("open");
});

createProjectModal.addEventListener("click", (e) =>{
    if(e.target === createProjectModal){
        createProjectModal.classList.remove("open");
    }
});