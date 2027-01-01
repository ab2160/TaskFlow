import { API_ENDPOINTS } from "../commonJs/api.js";
import { getToken } from "../commonJs/auth.js";

//Load resources (Project specific)
export async function fetchProjectResources(projectId) {
    const response = await fetch(
        `${API_ENDPOINTS.projects}/${projectId}/resources`,
        {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${getToken()}`
            }
        }
    );
    if (!response.ok) {
        throw new Error(`Failed to load resources: ${response.status}`);
    }
    return await response.json();
}

//Upload resources
export async function uploadResource(projectId, file) {
    const formData = new FormData();
    formData.append("file", file);
    const response = await fetch(
        `${API_ENDPOINTS.projects}/${projectId}/resources`,
        {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${getToken()}`
            },
            body: formData
        }
    );
    if (!response.ok) {
        throw new Error(`Failed to upload resource: ${response.status}`);
    }
    return await response.json();
}

//Download resource
export async function downloadResource(resourceId) {
    const response = await fetch(
        `${API_ENDPOINTS.resources}/${resourceId}/download`,
        {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${getToken()}`
            }
        }
    );
    if (!response.ok) {
        throw new Error(`Failed to download resource: ${response.status}`);
    }
    return await response.blob();
}

//Delete resource
export async function deleteResource(resourceId) {
    const response = await fetch(
        `${API_ENDPOINTS.resources}/${encodeURIComponent(resourceId)}`,
        {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${getToken()}`
            }
        }
    );
    if (!response.ok) {
        throw new Error(`Failed to delete resource: ${response.status}`);
    }
    return true;
}
