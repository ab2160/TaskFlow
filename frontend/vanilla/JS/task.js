const createTaskButton = document.getElementById("create-task-button");
const createTaskModal = document.getElementById("create-task");
const closeTaskModalButton = document.getElementById("close-task-modal-button");
const cancelTaskButton = document.getElementById("cancel-task-button");

const profileAvatarButton = document.getElementById("profile-avatar-button");
const profileDropdown = document.getElementById("profile-dropdown");
const logoutButton = document.getElementById("logout-button");

const sidebarContainer = document.getElementById("sidebar-container");
const resourceSidebarToggle = document.getElementById("resource-sidebar-toggle");
const closeSidebarButton = document.getElementById("close-sidebar-button");
const resourceBackdrop = document.getElementById("resource-backdrop");

const teamChatPanel = document.getElementById("team-chat-panel");
const chatBubbleButton = document.getElementById("chat-bubble-button");
const closeChatFullscreenButton = document.getElementById("close-chat-fullscreen-button");

const openInvitationButton = document.getElementById("open-invitation-button");
const invitationModal = document.getElementById("invitation-modal");
const closeInvitationButton = document.getElementById("close-invitation-modal");
const cancelInvitationButton = document.getElementById("cancel-invitation-button");

openInvitationButton.addEventListener("click", () => {
    invitationModal.classList.add("open");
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

createTaskButton.addEventListener("click", () => {
    createTaskModal.classList.add("open");
});

closeTaskModalButton.addEventListener("click", () => {
    createTaskModal.classList.remove("open");
});

cancelTaskButton.addEventListener("click", () => {
    createTaskModal.classList.remove("open");
});

createTaskModal.addEventListener("click", (e) => {
    if (e.target === createTaskModal) {
        createTaskModal.classList.remove("open");
    }
});

profileAvatarButton.addEventListener("click", () => {
    profileDropdown.classList.toggle("open");
});

logoutButton.addEventListener("click", () => {
    logout();
    window.location.href = "login.html";
});

function setSidebarOpen(open) {
    sidebarContainer.classList.toggle("open", open);
    resourceBackdrop.hidden = !open;
    resourceSidebarToggle.setAttribute("aria-expanded", String(open));
    resourceSidebarToggle.hidden = open;
}

resourceSidebarToggle.addEventListener("click", () => {
    const isOpen = sidebarContainer.classList.contains("open");
    setSidebarOpen(!isOpen);
});

closeSidebarButton.addEventListener("click", () => setSidebarOpen(false));
resourceBackdrop.addEventListener("click", () => setSidebarOpen(false));

function setChatFullscreen(open) {
    teamChatPanel.classList.toggle("fullscreen", open);
    chatBubbleButton.setAttribute("aria-expanded", String(open));
    chatBubbleButton.hidden = open;
}

chatBubbleButton.addEventListener("click", () => setChatFullscreen(true));
closeChatFullscreenButton.addEventListener("click", () => setChatFullscreen(false));

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (teamChatPanel.classList.contains("fullscreen")) {
            setChatFullscreen(false);
        }
        if (sidebarContainer.classList.contains("open")) {
            setSidebarOpen(false);
        }
    }
});

async function searchInvitationUsers(projectId, username) {
    try {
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
    } catch (error) {
        console.error("User search error:", error.message);
        return [];
    }
}

function displayInvitationUsers(users){
    const resultsContainer = document.getElementById("invitation-search-results");
    const template = document.getElementById("invitation-user-template");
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

const invitationSearchInput = document.getElementById("invitation-user-search");
let invitationSearchTimeout;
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

const invitationResults = document.getElementById("invitation-search-results");
invitationResults.addEventListener("click", async (e) => {
    const inviteButton = e.target.closest(".send-user-invitation-button");
    if (!inviteButton) return;
    const username = inviteButton.dataset.username;
    const projectId = new URLSearchParams(window.location.search).get("projectId");
    inviteButton.disabled = true;
    inviteButton.textContent = "Sending...";
    try {
        const response = await fetch(
            `${API_ENDPOINTS.projects}/${encodeURIComponent(projectId)}/invitations`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${getToken()}`
                },
                body: JSON.stringify({
                    username: username
                })
            }
        );
        if (!response.ok) {
            throw new Error(`Failed to send invitation: ${response.status}`);
        }
        inviteButton.textContent = "Invited";
        document.getElementById("invitation-message").textContent = `Invitation sent successfully to ${username}.`;
        document.getElementById("invitation-message").hidden = false;
    } catch (error) {
        console.error("Invitation error:", error.message);
        inviteButton.disabled = false;
        inviteButton.textContent = "Invite";
        document.getElementById("invitation-message").textContent = "Unable to send invitation. Please try again.";
        document.getElementById("invitation-message").hidden = false;
    }
});

//Project Members
async function loadProjectMembers(projectId) {
    try {
        const response = await fetch(`${API_ENDPOINTS.projects}/${projectId}/members`,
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
        const members = await response.json();
        console.log("Project members response:", members);
        return members;
    } catch (error) {
        console.error("Error loading project members:", error.message);
        return null;
    }
}

async function loadCurrentProject() {
    try {
        const params = new URLSearchParams(window.location.search);
        const projectId = params.get("projectId");
        if (!projectId) {
            console.error("Project ID is missing");
            return;
        }
        const response = await fetch(
            `${API_ENDPOINTS.projects}/${projectId}`,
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
        const project = await response.json();
        document.getElementById("current-project-name").textContent =
            project.name;
        document.getElementById("current-project-description").textContent =
            project.description || "No description";
        document.getElementById("project-status").textContent =
            project.status;

        const members = await loadProjectMembers(projectId);
        if (members !== null) {
            displayChatMembers(project, members);
        }

    } catch (error) {
        console.error("Error loading current project:", error.message);
    }
}

function getProjectParticipants(project, members) {
    const users = [];
    const owner = project.owner;

    if (owner) {
        users.push({
            user: owner,
            role: "OWNER"
        });
    }

    members.forEach(member => {
        if (owner && member.userId === owner.id) {
            return;
        }
        users.push({
            user: {
                id: member.userId,
                name: member.name,
                email: member.email
            },
            role: "MEMBER"
        });
    });

    return users;
}

function displayChatMembers(project, members) {
    const avatarContainer =
        document.getElementById("chat-member-avatars");

    const memberList =
        document.getElementById("chat-member-list");

    const memberCount =
        document.getElementById("chat-member-count");

    avatarContainer.innerHTML = "";
    memberList.innerHTML = "";

    const users = getProjectParticipants(project, members);
    users.forEach(participant => {
        const user = participant.user;
        if (!user)
            return;

        const name = user.name;
        const initial = name.charAt(0).toUpperCase();

        const avatar = document.createElement("span");
        avatar.className = "chat-member-avatar";
        avatar.textContent = initial;
        avatar.style.backgroundColor = getAvatarColor(user.id);
        avatarContainer.appendChild(avatar);

        const member = document.createElement("div");
        member.className = "chat-member";
        const memberName = document.createElement("strong");
        memberName.textContent = name;
        const memberRole = document.createElement("span");
        memberRole.textContent =
            participant.role === "OWNER"
                ? "Project Owner"
                : "Project Member";
        member.appendChild(memberName);
        member.appendChild(memberRole);
        memberList.appendChild(member);
    });

    memberCount.textContent = `${users.length} ${users.length === 1 ? "member" : "members"}`;
}

document.addEventListener("DOMContentLoaded", () => {
    loadCurrentProject();
});