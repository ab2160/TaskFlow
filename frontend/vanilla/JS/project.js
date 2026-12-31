import { initializeNavigation } from "./commonJs/navigation.js";
import { getCurrentUser } from "./commonJs/auth.js";
import { fetchProjects } from "./projects/projectApi.js";
import {createProjectCard, getProjectColumn, updateProjectCounts, loadProjectCardMembers} from "./projects/projectCards.js";
import { initializeProjectModals } from "./projects/projectModals.js";
import { initializeProjectSearch } from "./projects/projectSearch.js";
import {initializeInvitationNotifications} from "./invitations/invitationNotification.js";

async function loadProjects(currentUser) {
    try {
        const projects = await fetchProjects();
        document.querySelectorAll(".project-list").forEach(list => {
            list.innerHTML = "";
        });
        projects.forEach(project => {
            const column = getProjectColumn(project.status);
            if (!column) return;
            const card = createProjectCard(project, currentUser);
            column.appendChild(card);
            loadProjectCardMembers(project.id, card);
        });
        updateProjectCounts();
    } catch (error) {
        console.error("Error loading projects:", error.message);
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    initializeNavigation();

    const currentUser = getCurrentUser();
    if(!currentUser){
        window.location.href = "login.html";
        return;
    }

    await loadProjects(currentUser);

    initializeProjectModals(() => loadProjects(currentUser));

    initializeProjectSearch();

    initializeInvitationNotifications(() => loadProjects(currentUser));

});