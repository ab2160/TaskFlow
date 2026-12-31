import { searchInvitationUsers, sendInvitation } from "./invitationApi.js";

export function initializeInvitationSearch(projectId) {
    const openInvitationButton = document.getElementById("open-invitation-button");
    const invitationModal = document.getElementById("invitation-modal");
    const closeInvitationButton = document.getElementById("close-invitation-modal");
    const cancelInvitationButton = document.getElementById("cancel-invitation-button");
    const invitationSearchInput = document.getElementById("invitation-user-search");
    const resultsContainer = document.getElementById("invitation-search-results");
    const invitationMessage = document.getElementById("invitation-message");
    const template = document.getElementById("invitation-user-template");
    let invitationSearchTimeout;

    openInvitationButton.addEventListener("click", () => {
        invitationSearchInput.value = "";
        resultsContainer.innerHTML = "";
        resultsContainer.hidden = true;
        invitationMessage.textContent = "";
        invitationMessage.hidden = true;
        invitationModal.classList.add("open");
        invitationSearchInput.focus();
    });

    closeInvitationButton.addEventListener("click", () => {
        invitationModal.classList.remove("open");
    });

    cancelInvitationButton.addEventListener("click", () => {
        invitationModal.classList.remove("open");
    });

    invitationModal.addEventListener("click", (e) => {
        if (e.target === invitationModal) {
            invitationModal.classList.remove("open");
        }
    });

    function displayInvitationUsers(users) {
        resultsContainer.innerHTML = "";
        if (users.length === 0) {
            resultsContainer.textContent = "No available users found.";
            resultsContainer.hidden = false;
            return;
        }
        users.forEach(user => {
            const result = template.content.querySelector(".invitation-user-result").cloneNode(true);
            const name = user.name || user.username || "User";
            result.querySelector(".invitation-user-name").textContent = name;
            result.querySelector(".invitation-user-username").textContent = `@${user.username}`;
            result.querySelector(".send-user-invitation-button").dataset.username = user.username;
            resultsContainer.appendChild(result);
        });
        resultsContainer.hidden = false;
    }


    invitationSearchInput.addEventListener("input", () => {
        clearTimeout(invitationSearchTimeout);
        const username = invitationSearchInput.value.trim();
        if (!username) {
            document.getElementById("invitation-search-results").hidden = true;
            return;
        }
        const projectId = new URLSearchParams(window.location.search).get("projectId");
        invitationSearchTimeout = setTimeout(async () => {
            const users = await searchInvitationUsers(projectId, username);
            displayInvitationUsers(users);
        }, 300);
    });

    resultsContainer.addEventListener("click", async (e) => {
        const inviteButton = e.target.closest(".send-user-invitation-button");
        if (!inviteButton || inviteButton.disabled) return;
        const username = inviteButton.dataset.username;
        inviteButton.disabled = true;
        inviteButton.textContent = "Sending...";
        invitationMessage.textContent = "";
        invitationMessage.hidden = true;
        try {
            await sendInvitation(projectId, username);
            inviteButton.textContent = "Invited";
            invitationMessage.textContent = `Invitation sent successfully to ${username}.`;
            invitationMessage.hidden = false;
        } catch (error) {
            console.error("Invitation error:", error.message);
            inviteButton.disabled = false;
            inviteButton.textContent = "Invite";
            invitationMessage.textContent = "Unable to send invitation. Please try again.";
            invitationMessage.hidden = false;
        }
    });
}