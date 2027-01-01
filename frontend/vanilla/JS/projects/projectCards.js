import { createMemberAvatar } from "../commonJs/avatar.js";
import { getToken } from "../commonJs/auth.js";
import { API_ENDPOINTS } from "../commonJs/api.js";

export function getProjectColumn(status) {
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

export function createProjectCard(project, currentUser) {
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

    const editButton =  card.querySelector(".edit-project-button");
    const deleteButton = card.querySelector(".delete-project-button");
    const leaveButton = card.querySelector(".leave-project-button");

    if(!currentUser){
        editButton.hidden = true;
        deleteButton.hidden = true;
        leaveButton.hidden = true;
    }else{
        const isOwner = String(project.owner?.id) === String(currentUser.id);
        editButton.hidden = !isOwner;
        deleteButton.hidden = !isOwner;
        leaveButton.hidden = isOwner;
    }
    return card;
}

export function updateProjectCounts() {
    document.querySelectorAll(".project-board > section").forEach(section => {
        const projectList = section.querySelector(".project-list");
        const countElement = section.querySelector(".project-count");
        if (projectList && countElement) {
            countElement.textContent =
                projectList.querySelectorAll(".project-card").length;
        }
    });
}

export async function loadProjectCardMembers(projectId, card) {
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
