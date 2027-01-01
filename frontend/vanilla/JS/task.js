import { initializeNavigation } from "./commonJs/navigation.js";
import {fetchCurrentProject, fetchProjectMembers} from "./tasks/taskApi.js";
import { getCurrentUser } from "./commonJs/auth.js";
import { displayChatMembers } from "./tasks/taskMembers.js";
import { initializeTaskModals } from "./tasks/taskModals.js";
import { initializeTaskSidebar } from "./tasks/taskSidebar.js";
import { initializeTaskChat } from "./tasks/taskChat.js";
import {initializeInvitationSearch} from "./invitations/invitationSearch.js";
import { initializeTaskResources } from "./resources/taskResources.js";

async function loadCurrentProject(projectId) {
    try {
        const project = await fetchCurrentProject(projectId);
        document.getElementById("current-project-name").textContent = project.name;
        document.getElementById("current-project-description").textContent = project.description || "No description";
        document.getElementById("project-status").textContent = project.status;
        const currentUser = getCurrentUser();
        const invitationButton = document.getElementById("open-invitation-button");
        const isOwner = currentUser && String(project.owner?.id) === String(currentUser.id);
        invitationButton.hidden = !isOwner;
        const members = await fetchProjectMembers(projectId);
        displayChatMembers(project, members);
    } catch (error) {
        console.error("Error loading current project:", error.message);
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    initializeNavigation();
    initializeTaskModals();
    initializeTaskSidebar();
    initializeTaskChat();

    const params = new URLSearchParams(window.location.search);
    const projectId = params.get("projectId");
    if (!projectId) {
        console.error("Project ID is missing");
        return;
    }
    await loadCurrentProject(projectId);
    initializeInvitationSearch(projectId);
    initializeTaskResources(projectId);
});