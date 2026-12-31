import { getAvatarColor } from "../commonJs/avatar.js";

export function getProjectParticipants(project, members) {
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

export function displayChatMembers(project, members) {
    const avatarContainer = document.getElementById("chat-member-avatars");
    const memberList = document.getElementById("chat-member-list");
    const memberCount = document.getElementById("chat-member-count");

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