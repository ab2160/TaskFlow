const createProjectButton = document.getElementById("create-project-button");
const createProjectModal = document.getElementById("create-project");
const closeModalButton = document.getElementById("close-modal-button");
const cancelProjectButton = document.getElementById("cancel-project-button");
const createProjectForm = document.getElementById("create-project-form");
const projectFormError = document.getElementById("project-form-error");
const projectStatusGroup = document.getElementById("project-status-group");

const deleteProjectModal = document.getElementById("delete-project-modal");
const deleteProjectMessage = document.getElementById("delete-project-message");
const deleteProjectError = document.getElementById("delete-project-error");
const confirmDeleteProjectButton = document.getElementById("confirm-delete-project-button");

const profileAvatarButton = document.getElementById("profile-avatar-button");
const profileDropdown = document.getElementById("profile-dropdown");
const logoutButton = document.getElementById("logout-button");

const projectSearchInput = document.getElementById("project-search-input");
const projectSearchResults = document.getElementById("project-search-results");

const projectBoard = document.querySelector(".project-board");
const closeDeleteModalButton = document.getElementById("close-delete-modal-button");
const cancelDeleteModalButton = document.getElementById("cancel-delete-project-button");

let editingProjectId = null;
let deletingProjectId = null;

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

profileAvatarButton.addEventListener("click", () => {
    profileDropdown.classList.toggle("open");
})

logoutButton.addEventListener("click", () => {
    logout();
    window.location.href = "login.html";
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

async function searchProjects(name) {
    try {
        const response = await fetch(
            `${API_ENDPOINTS.projects}/search?name=${encodeURIComponent(name)}`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${getToken()}`
                }
            }
        );

        if (!response.ok) {
            throw new Error(`Failed to search projects: ${response.status}`);
        }
        const projects = await response.json();
        projectSearchResults.innerHTML = "";
        if (projects.length === 0) {
            projectSearchResults.innerHTML =
                `<p class="project-search-empty">No projects found</p>`;
            projectSearchResults.hidden = false;
            return;
        }
        projects.forEach(project => {
            const link = document.createElement("a");
            link.className = "project-search-result";
            link.href = `task.html?projectId=${project.id}`;
            link.textContent = project.name;
            projectSearchResults.appendChild(link);
        });

        projectSearchResults.hidden = false;

    } catch (error) {
        console.error("Project search error:", error.message);
    }
}

projectSearchInput.addEventListener("input", () => {
    const name = projectSearchInput.value.trim();
    if (name === "") {
        projectSearchResults.innerHTML = "";
        projectSearchResults.hidden = false;
        return;
    }
    searchProjects(name);
});

function getProjectColumn(status) {
    if (status == null) return null;
    switch (status.toUpperCase()) {
        case "PLANNED":
            return document.getElementById("planned-projects");
        case "IN_PROGRESS":
            return document.getElementById("in-progress-projects");
        case "COMPLETED":
            return document.getElementById("completed-projects");
        case "CANCELLED":
            return document.getElementById("cancelled-projects");
        default:
            return null;
    }
}

function createProjectCard(project) {
    const template = document.getElementById("project-card-template");
    const card = template.content.querySelector(".project-card").cloneNode(true);
    card.dataset.ownerId = project.owner?.id || "";
    card.dataset.projectId = project.id;
    card.dataset.projectStatus = project.status || "PLANNED";
    card.dataset.projectDeadline = project.deadline || "";
    card.dataset.projectDescription = project.description || "";
    card.querySelector(".project-card-title").textContent = project.name;
    card.querySelector(".project-card-description").textContent = project.description || "No description";
    card.querySelector(".project-card-link").href = `task.html?projectId=${project.id}`;
    const avatarContainer = card.querySelector(".project-avatars");
    if (project.owner) {
        const ownerAvatar = createMemberAvatar(project.owner);
        avatarContainer.appendChild(ownerAvatar);
    }
    return card;
}

async function loadProjectCardMembers(projectId, card) {
    try {
        const response = await fetch(
            `${API_ENDPOINTS.projects}/${projectId}/members`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${getToken()}`
                }
            }
        );
        if (!response.ok) {
            throw new Error(`Failed to load members: ${response.status}`);
        }
        const members = await response.json();
        const avatarContainer = card.querySelector(".project-avatars");
        const ownerId = card.dataset.ownerId;
        members.forEach(member => {
            if (String(member.userId) === ownerId) {
                return;
            }
            const user = {
                id: member.userId,
                name: member.name,
                email: member.email
            };
            avatarContainer.appendChild(createMemberAvatar(user));
        });
        const memberCount = members.filter(member =>
            String(member.userId) !== ownerId).length + (ownerId ? 1 : 0);
        card.querySelector(".project-member-count").textContent =
            `${memberCount} ${memberCount === 1 ? "member" : "members"}`;
    } catch (error) {
        console.error("Error loading card members:", error.message);
    }
}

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

function updateProjectCounts() {
    document.querySelectorAll(".project-board > section").forEach(section => {
        const projectList = section.querySelector(".project-list");
        const countElement = section.querySelector(".project-count");
        if (projectList && countElement) {
            countElement.textContent =
                projectList.querySelectorAll(".project-card").length;
        }
    });
}

async function loadProjects() {
    try {
        const response = await fetch(API_ENDPOINTS.projects, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${getToken()}`
            }
        });
        if (!response.ok) {
            window.location.href = "login.html";
            throw new Error(`Failed to load projects: ${response.status}`);
        }
        const projects = await response.json();
        document.querySelectorAll(".project-list").forEach(list => {
            list.innerHTML = "";
        });
        projects.forEach(project => {
            const column = getProjectColumn(project.status);
            if (!column) {
                console.warn("Unknown project status:", project.status);
                return;
            }
            const card = createProjectCard(project);
            column.appendChild(card);
            loadProjectCardMembers(project.id, card);
        });
        updateProjectCounts();

    } catch (error) {
        console.error("Error loading projects:", error.message);
    }
}

async function saveProject(projectData, projectId) {
    try {
        const isUpdate = projectId !== null;
        const url = isUpdate ? `${API_ENDPOINTS.projects}/${projectId}` : API_ENDPOINTS.projects;

        const response = await fetch(url, {
            method: isUpdate ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${getToken()}`
            },
            body: JSON.stringify(projectData)
        });
        if (!response.ok) {
            const errorMessage = await response.text();
            console.error("Project save failed:", response.status, errorMessage);
            throw new Error(`Failed to ${isUpdate ? "update" : "create"} project.`);
        }
        return true;
    } catch (error) {
        console.error("Error saving project:", error.message);
        projectFormError.textContent = error.message;
        projectFormError.hidden = false;
        return false;
    }
}

createProjectForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitButton = document.getElementById("submit-project-button");
    const isUpdate = editingProjectId !== null;
    const projectId = editingProjectId;
    const deadline = document.getElementById("project-deadline").value;
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 8);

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
        const success = await saveProject(projectData, projectId);
        if (success) {
            createProjectModal.classList.remove("open");
            createProjectForm.reset();
            editingProjectId = null;
            await loadProjects();
        }
    } finally {
        submitButton.disabled = false;
        submitButton.textContent =
            editingProjectId === null ? "Create Project" : "Update Project";
    }
});

async function deleteProject(projectId) {
    try {
        const response = await fetch(
            `${API_ENDPOINTS.projects}/${projectId}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${getToken()}`
                }
            }
        );
        if (!response.ok) {
            throw new Error(`Failed to delete project: ${response.status}`);
        }
        return true;
    } catch (error) {
        console.error("Error deleting project:", error.message);
        deleteProjectError.textContent = error.message;
        deleteProjectError.hidden = false;
        return false;
    }
}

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

async function loadMyInvitations() {
    try {
        const response = await fetch(`${API_ENDPOINTS.invitations}`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${getToken()}`
                }
            }
        );
        if (!response.ok) {
            throw new Error(`Failed to load invitations: ${response.status}`);
        }
        const invitations = await response.json();
        const pendingInvitations = invitations.filter(invitation =>
            invitation.status === "PENDING"
        );
        displayInvitationNotifications(pendingInvitations);
    } catch (error) {
        console.error("Error loading invitations:", error.message);
    }
}

function displayInvitationNotifications(invitations) {
    const container = document.getElementById("invitation-notifications");
    const template = document.getElementById("invitation-notification-template");
    container.innerHTML = "";
    invitations.forEach(invitation => {
        const notification = template.content.querySelector(".invitation-notification").cloneNode(true);
        notification.dataset.invitationId = invitation.id;
        const projectName = invitation.project?.name || "a project";
        notification.querySelector(".invitation-notification-message").textContent =
            `You have been invited to join "${projectName}".`;
        container.appendChild(notification);
    });
}

async function respondToInvitation(invitationId, action) {
    try {
        const response = await fetch(
            `${API_ENDPOINTS.invitations}/${action}/${invitationId}`,
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${getToken()}`
                }
            }
        );
        if (!response.ok) {
            throw new Error(`Failed to ${action} invitation: ${response.status}`);
        }
        return true;
    } catch (error) {
        console.error(`Invitation ${action} error:`, error.message);
        return false;
    }
}

const invitationNotifications = document.getElementById("invitation-notifications");
invitationNotifications.addEventListener("click", async (e) => {
    const acceptButton = e.target.closest(".accept-invitation-button");
    const declineButton = e.target.closest(".decline-invitation-button");
    if (!acceptButton && !declineButton) return;
    const notification = e.target.closest(".invitation-notification");
    const invitationId = notification.dataset.invitationId;
    const action = acceptButton ? "accept" : "decline";
    const buttons = notification.querySelectorAll("button");
    buttons.forEach(button => button.disabled = true);
    const clickedButton = acceptButton || declineButton;
    const originalText = clickedButton.textContent;
    clickedButton.textContent =
        action === "accept" ? "Accepting..." : "Declining...";
    try {
        const success = await respondToInvitation(invitationId, action);
        if (success) {
            notification.remove();
            if (action === "accept") {
                await loadProjects();
            }
        }
    } finally {
        buttons.forEach(button => button.disabled = false);
        clickedButton.textContent = originalText;
    }
});

document.addEventListener("DOMContentLoaded", () => {
    loadProjects();
    loadMyInvitations();
});