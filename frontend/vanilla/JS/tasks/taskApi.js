import { API_ENDPOINTS } from "../commonJs/api.js";
import { getToken } from "../commonJs/auth.js";

export async function fetchCurrentProject(projectId) {
    const response = await fetch(`${API_ENDPOINTS.projects}/${projectId}`,
        {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${getToken()}`
            }
        }
    );
    if (!response.ok) {
        throw new Error(`Failed to load project: ${response.status}`);
    }
    return await response.json();
}

export async function fetchProjectMembers(projectId) {
    const response = await fetch(
        `${API_ENDPOINTS.projects}/${encodeURIComponent(projectId)}/members`,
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
    return await response.json();
}

export async function fetchProjectTasks(projectId) {
    const response = await fetch(`${API_ENDPOINTS.projects}/${projectId}/tasks`,
        {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${getToken()}`
            }
        }
    );
    if (!response.ok) {
        throw new Error(`Failed to load tasks: ${response.status}`);
    }
    return await response.json();
}

export async function fetchTaskSteps(taskId) {
    const response = await fetch(`${API_ENDPOINTS.tasks}/${taskId}/steps`,
        {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${getToken()}`
            }
        }
    );
    if (!response.ok) {
        throw new Error(`Failed to load task steps: ${response.status}`);
    }
    return await response.json();
}

export async function createTask(projectId, taskData) {
    const response = await fetch(
        `${API_ENDPOINTS.projects}/${projectId}/tasks`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${getToken()}`
            },
            body: JSON.stringify(taskData)
        }
    );
    if (!response.ok) {
        const errorMessage = await response.text();
        console.error("Task creation failed:", response.status, errorMessage);
        throw new Error(`Failed to create task (HTTP ${response.status}).`);
    }
    return true;
}