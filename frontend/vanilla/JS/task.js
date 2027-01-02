import { initializeNavigation } from "./commonJs/navigation.js";
import {fetchCurrentProject, fetchProjectMembers, fetchProjectTasks, fetchTaskSteps} from "./tasks/taskApi.js";
import { getCurrentUser } from "./commonJs/auth.js";
import { displayChatMembers } from "./tasks/taskMembers.js";
import { initializeTaskModals } from "./tasks/taskModals.js";
import { initializeTaskSidebar } from "./tasks/taskSidebar.js";
import { initializeTaskChat } from "./tasks/taskChat.js";
import {initializeInvitationSearch} from "./invitations/invitationSearch.js";
import { initializeTaskResources } from "./resources/taskResources.js";
import { getTaskColumn, createTaskCard, displayTaskSteps, updateTaskCounts, updateProjectProgress } from "./tasks/taskCards.js";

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
        return project;
    } catch (error) {
        console.error("Error loading current project:", error.message);
    }
}

async function loadTasks(projectId) {
    try {
        const tasks = await fetchProjectTasks(projectId);
        document.querySelectorAll(".task-list").forEach(list => {
            list.innerHTML = "";
        });

        for (const task of tasks) {
            const column = getTaskColumn(task.status);
            if (!column) {
                console.warn("Unknown task status:", task.status);
                continue;
            }
            const card = createTaskCard(task);
            column.appendChild(card);

            try {
                const steps = await fetchTaskSteps(task.id);
                displayTaskSteps(card, steps);
            } catch (error) {
                console.error(`Failed to load steps for task ${task.id}:`,error.message);
            }
        }

        updateTaskCounts();
        updateProjectProgress();

    } catch (error) {
        console.error("Error loading tasks:", error.message);
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    initializeNavigation();
    initializeTaskSidebar();
    initializeTaskChat();

    const params = new URLSearchParams(window.location.search);
    const projectId = params.get("projectId");
    if (!projectId) {
        console.error("Project ID is missing");
        return;
    }
    const project = await loadCurrentProject(projectId);
    initializeTaskModals(projectId, () => loadTasks(projectId), project);   
    await loadTasks(projectId);
    initializeInvitationSearch(projectId);
    initializeTaskResources(projectId);
});