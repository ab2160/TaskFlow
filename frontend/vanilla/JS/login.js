import { API_ENDPOINTS } from "./commonJs/api.js";
import { isAuthenticated, saveToken } from "./commonJs/auth.js";
import { initializeNavigation } from "./commonJs/navigation.js";

const loginForm = document.getElementById("login-form");

initializeNavigation();

if (isAuthenticated()) {
    window.location.href = "project.html";
}

async function login(loginData, rememberMe) {
    try {
        const response = await fetch(API_ENDPOINTS.login, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(loginData)
        });

        if (!response.ok) {
            alert("Login failed. Please check your credentials.");
            return;
        }

        const data = await response.json();
        if (!data.token) {
            throw new Error("Login response did not contain a token.");
        }
        saveToken(data.token, data.name, data.id, rememberMe);
        window.location.href = "project.html";
    } catch (error) {
        console.error("Login error:", error.message);
        alert("Unable to complete login. Please try again.");
    }
}

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const identifier = document.getElementById("username-or-email").value.trim();
    const password = document.getElementById("password").value;
    const rememberMe = document.getElementById("rememberMe").checked;
    const loginData = {
        identifier,
        password,
        rememberMe
    };
    await login(loginData, rememberMe);
});