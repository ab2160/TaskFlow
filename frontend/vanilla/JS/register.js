import { API_ENDPOINTS } from "./commonJs/api.js";
import { isAuthenticated } from "./commonJs/auth.js";
import { initializeNavigation } from "./commonJs/navigation.js";

const registerForm = document.getElementById("registration-form");
initializeNavigation();

if (isAuthenticated()) {
    window.location.href = "project.html";
}
async function register(registerData) {
    try {
        const response = await fetch(API_ENDPOINTS.register, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(registerData)
        });

        if (!response.ok) {
            console.log(await response.text())
            alert("Email already exist.");
            return;
        }

        window.location.href = "login.html";
    } catch (error) {
        console.error("Registration error:", error.message);
    }
}

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const registerData = {
        name: name,
        username: username,
        email: email,
        password: password,
    };

    await register(registerData);
});
