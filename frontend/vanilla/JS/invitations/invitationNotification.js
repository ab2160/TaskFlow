import { API_ENDPOINTS } from "../commonJs/api.js";
import { getToken } from "../commonJs/auth.js";

export async function initializeInvitationNotifications(loadProjects) {
    const invitationNotifications = document.getElementById("invitation-notifications");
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
}