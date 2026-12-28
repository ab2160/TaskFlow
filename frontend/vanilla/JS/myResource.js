const profileAvatarButton = document.getElementById("profile-avatar-button");
const profileDropdown = document.getElementById("profile-dropdown");
const logoutButton = document.getElementById("logout-button");

profileAvatarButton.addEventListener("click", () => {
    profileDropdown.classList.toggle("open");
})

logoutButton.addEventListener("click", () => {
    logout();
    window.location.href = "login.html";
});
