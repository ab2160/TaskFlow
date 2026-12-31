export function initializeTaskModals() {
    const createTaskButton = document.getElementById("create-task-button");
    const createTaskModal = document.getElementById("create-task");
    const closeTaskModalButton = document.getElementById("close-task-modal-button");
    const cancelTaskButton = document.getElementById("cancel-task-button");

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
}