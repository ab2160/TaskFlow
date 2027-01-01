import { API_ENDPOINTS } from "../commonJs/api.js";
import { getToken } from "../commonJs/auth.js";

//Load Projects
export async function fetchProjects() {
    const response = await fetch(API_ENDPOINTS.projects, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${getToken()}`
        }
    });
    if (!response.ok) {
        throw new Error(`Failed to load projects: ${response.status}`);
    }
    return await response.json();
}

//Create or Update a Project
export async function saveProject(projectData, projectId = null) {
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
        throw new Error(
            `Failed to ${isUpdate ? "update" : "create"} project (HTTP ${response.status}).`
        );
    }
    return true;
}

//Delete a project
export async function deleteProject(projectId) {
    const response = await fetch(
        `${API_ENDPOINTS.projects}/${encodeURIComponent(projectId)}`,
        {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${getToken()}`
            }
        }
    );
    if (!response.ok) {
        const errorMessage = await response.text();
        console.error("Project deletion failed:", response.status, errorMessage);
        throw new Error(`Failed to delete project (HTTP ${response.status}).`);
    }
    return true;
}

//Leave project (A member)
export async function leaveProject(projectId) {
    const response = await fetch(
        `${API_ENDPOINTS.projects}/${projectId}/leave`,
        {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${getToken()}`
            }
        }
    );
    if (!response.ok) {
        const errorMessage = await response.text();
        console.error("Leave project failed:", response.status, errorMessage);
        throw new Error(`Failed to leave project (HTTP ${response.status}).`);
    }
    return true;
}