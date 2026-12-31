import { API_ENDPOINTS } from "../commonJs/api.js";
import { getToken } from "../commonJs/auth.js";

export async function searchInvitationUsers(projectId, username){
    const response = await fetch(
            `${API_ENDPOINTS.projects}/${encodeURIComponent(projectId)}/users/search?username=${encodeURIComponent(username)}`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${getToken()}`
                }
            }
        );
        if (!response.ok) {
            throw new Error(`Failed to search users: ${response.status}`);
        }
        return await response.json();
}

export async function sendInvitation(projectId, username) {
    const response = await fetch(
        `${API_ENDPOINTS.projects}/${encodeURIComponent(projectId)}/invitations`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${getToken()}`
            },
            body: JSON.stringify({ username })
        }
    );
    if (!response.ok) {
        throw new Error(`Failed to send invitation: ${response.status}`);
    }
    return true;
}