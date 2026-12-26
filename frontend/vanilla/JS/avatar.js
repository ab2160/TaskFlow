const Name = localStorage.getItem("currentName");
const userId = localStorage.getItem("currentId");
const userAvatar = document.getElementById("profile-avatar-button");

const avatarColors = ["#7C3AED", "#F59AA3", "#86D9A0", "#93C5FD"];

function getAvatarColor(userId){
    const index = (Number(userId - 1) % avatarColors.length);
    return avatarColors[index];
}

if(Name && userAvatar && userId){
    userAvatar.textContent = Name.charAt(0).toUpperCase();
    userAvatar.style.backgroundColor = getAvatarColor(userId);
}