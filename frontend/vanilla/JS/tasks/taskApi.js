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