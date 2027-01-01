import { saveProject, deleteProject, leaveProject } from "./projectApi.js";

export function initializeProjectModals(loadProjects) {
    const createProjectButton = document.getElementById("create-project-button");
    const createProjectModal = document.getElementById("create-project");
    const closeModalButton = document.getElementById("close-modal-button");
    const cancelProjectButton = document.getElementById("cancel-project-button");
    const createProjectForm = document.getElementById("create-project-form");
    const projectFormError = document.getElementById("project-form-error");
    const projectStatusGroup = document.getElementById("project-status-group");
    const submitButton = document.getElementById("submit-project-button");

    const deleteProjectModal = document.getElementById("delete-project-modal");
    const deleteProjectMessage = document.getElementById("delete-project-message");
    const deleteProjectError = document.getElementById("delete-project-error");
    const confirmDeleteProjectButton = document.getElementById("confirm-delete-project-button");
    const projectBoard = document.querySelector(".project-board");
    const closeDeleteModalButton = document.getElementById("close-delete-modal-button");
    const cancelDeleteModalButton = document.getElementById("cancel-delete-project-button");

    const leaveProjectModal = document.getElementById("leave-project-modal");
    const leaveProjectMessage = document.getElementById("leave-project-message");
    const leaveProjectError = document.getElementById("leave-project-error");
    const closeLeaveModalButton = document.getElementById("close-leave-modal-button");
    const confirmLeaveProjectButton = document.getElementById("confirm-leave-project-button");
    const cancelLeaveProjectButton = document.getElementById("cancel-leave-project-button");

    let editingProjectId = null;
    let deletingProjectId = null;
    let leavingProjectId = null;

    createProjectButton.addEventListener("click", () => {
        editingProjectId = null;
        createProjectForm.reset();
        projectFormError.textContent = "";
        projectFormError.hidden = true;
        projectStatusGroup.hidden = true;
        document.getElementById("modal-title").textContent = "Create Project";
        document.getElementById("submit-project-button").textContent = "Create Project";
        createProjectModal.classList.add("open");
    });

    closeModalButton.addEventListener("click", () => {
        createProjectModal.classList.remove("open");
        editingProjectId = null;
    });

    cancelProjectButton.addEventListener("click", () => {
        createProjectModal.classList.remove("open");
        editingProjectId = null;
    });

    createProjectModal.addEventListener("click", (e) => {
        if (e.target === createProjectModal) {
            createProjectModal.classList.remove("open");
            editingProjectId = null;
        }
    });

    closeDeleteModalButton.addEventListener("click", () => {
        deleteProjectModal.classList.remove("open");
        deletingProjectId = null;
    });

    cancelDeleteModalButton.addEventListener("click", () => {
        deleteProjectModal.classList.remove("open");
        deletingProjectId = null;
    });

    deleteProjectModal.addEventListener("click", (e) => {
        if (e.target === deleteProjectModal) {
            deleteProjectModal.classList.remove("open");
            deletingProjectId = null;
        }
    });

    closeLeaveModalButton.addEventListener("click", () => {
        leaveProjectModal.classList.remove("open");
        leavingProjectId = null;
    });

    cancelLeaveProjectButton.addEventListener("click", () => {
        leaveProjectModal.classList.remove("open");
        leavingProjectId = null;
    });

    leaveProjectModal.addEventListener("click", (e) => {
        if (e.target === leaveProjectModal) {
            leaveProjectModal.classList.remove("open");
            leavingProjectId = null;
        }
    });

    createProjectForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (submitButton.disabled) 
        return;
    const isUpdate = editingProjectId !== null;
    const projectId = editingProjectId;
    const deadline = document.getElementById("project-deadline").value;
    const currentTime = new Date().toTimeString().slice(0, 8);
    const projectData = {
        name: document.getElementById("project-name").value.trim(),
        description: document.getElementById("project-description").value.trim(),
        deadline: deadline ? `${deadline}T${currentTime}` : null
    };
    if (isUpdate) {
        projectData.status = document.getElementById("project-status").value;
    }
    submitButton.disabled = true;
    submitButton.textContent = isUpdate ? "Updating..." : "Creating...";
    projectFormError.textContent = "";
    projectFormError.hidden = true;
    try {
        await saveProject(projectData, projectId);
        createProjectModal.classList.remove("open");
        createProjectForm.reset();
        editingProjectId = null;

    } catch (error) {
        projectFormError.textContent = error.message;
        projectFormError.hidden = false;
        return;

    } finally {
        submitButton.disabled = false;
        submitButton.textContent =
            editingProjectId === null ? "Create Project" : "Update Project";
    }
    await loadProjects();
});

    projectBoard.addEventListener("click", (e) => {
        const editButton = e.target.closest(".edit-project-button");
        if (editButton) {
            const projectCard = editButton.closest(".project-card");
            editingProjectId = projectCard.dataset.projectId;
            document.getElementById("project-name").value = projectCard.querySelector(".project-card-title").textContent;
            document.getElementById("project-description").value = projectCard.dataset.projectDescription;
            document.getElementById("project-deadline").value = projectCard.dataset.projectDeadline.slice(0, 10);
            document.getElementById("project-status").value = projectCard.dataset.projectStatus;
            projectStatusGroup.hidden = false;
            projectFormError.textContent = "";
            projectFormError.hidden = true;
            document.getElementById("modal-title").textContent = "Update Project";
            document.getElementById("submit-project-button").textContent = "Update Project";
            projectCard.querySelector(".project-menu-dropdown").hidden = true;
            createProjectModal.classList.add("open");
            return;
        }

        const deleteButton = e.target.closest(".delete-project-button");
        if (deleteButton) {
            const projectCard = deleteButton.closest(".project-card");
            deletingProjectId = projectCard.dataset.projectId;
            const projectName = projectCard.querySelector(".project-card-title").textContent;
            deleteProjectMessage.textContent =
                `Are you sure you want to delete "${projectName}"?\n\n` +
                "This action cannot be undone.";
            deleteProjectError.textContent = "";
            deleteProjectError.hidden = true;
            projectCard.querySelector(".project-menu-dropdown").hidden = true;
            deleteProjectModal.classList.add("open");
            return;
        }

        const leaveButton = e.target.closest(".leave-project-button");
        if (leaveButton) {
            const projectCard = leaveButton.closest(".project-card");
            leavingProjectId = projectCard.dataset.projectId;
            const projectName = projectCard.querySelector(".project-card-title").textContent;
            leaveProjectMessage.textContent =
                `Are you sure you want to leave "${projectName}"?\n\n` +
                "You will lose access to this project's tasks and resources.";
            leaveProjectError.textContent = "";
            leaveProjectError.hidden = true;
            projectCard.querySelector(".project-menu-dropdown").hidden = true;
            leaveProjectModal.classList.add("open");
            return;
        }

        const menuButton = e.target.closest(".project-menu-button");
        if (menuButton) {
            const projectCard = menuButton.closest(".project-card");
            const dropdown = projectCard.querySelector(".project-menu-dropdown");
            document.querySelectorAll(".project-menu-dropdown").forEach(menu => {
                if (menu !== dropdown) {
                    menu.hidden = true;
                }
            });
            dropdown.hidden = !dropdown.hidden;
        }
    });

    confirmDeleteProjectButton.addEventListener("click", async () => {
        if (deletingProjectId === null) return;

        confirmDeleteProjectButton.disabled = true;
        confirmDeleteProjectButton.textContent = "Deleting...";

        try {
            const success = await deleteProject(deletingProjectId);
            if (success) {
                deleteProjectModal.classList.remove("open");
                deletingProjectId = null;
                await loadProjects();
            }
        } finally {
            confirmDeleteProjectButton.disabled = false;
            confirmDeleteProjectButton.textContent = "Delete Project";
        }
    });

    confirmLeaveProjectButton.addEventListener("click", async () => {
        if (leavingProjectId === null)
            return;
        confirmLeaveProjectButton.disabled = true;
        confirmLeaveProjectButton.textContent = "Leaving...";
        leaveProjectError.textContent = "";
        leaveProjectError.hidden = true;
        let success = false;
        try {
            await leaveProject(leavingProjectId);
            success = true;
            leaveProjectModal.classList.remove("open");
            leavingProjectId = null;
        } catch (error) {
            leaveProjectError.textContent = error.message;
            leaveProjectError.hidden = false;
        } finally {
            confirmLeaveProjectButton.disabled = false;
            confirmLeaveProjectButton.textContent = "Leave Project";
        }
        if (success) {
            await loadProjects();
        }
    });
}