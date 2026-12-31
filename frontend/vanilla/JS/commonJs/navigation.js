import { logout } from "./auth.js";

export function initializeNavigation() {
    const hamburger = document.querySelector(".hamburger");
    const navigation = document.querySelector(".navigation-links");
    const profileAvatarButton = document.getElementById("profile-avatar-button");
    const profileDropdown = document.getElementById("profile-dropdown");
    const logoutButton = document.getElementById("logout-button");

    hamburger.addEventListener("click", () => {
        navigation.classList.toggle("open");
    });
    if (profileAvatarButton && profileDropdown) {
        profileAvatarButton.addEventListener("click", () => {
            profileDropdown.hidden = !profileDropdown.hidden;
        });
    }
    if (logoutButton) {
        logoutButton.addEventListener("click", () => {
            logout();
            window.location.href = "login.html";
        });
    }
}