const loginForm = document.getElementById("login-form");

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

        if (response.ok) {
            saveToken(data.token, data.name, data.id, rememberMe);
            window.location.href = "project.html";
        }
    } catch (error) {
        console.error("Login error:", error.message);
    }
}

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const identifier = document.getElementById('username-or-email').value.trim();
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    const loginData = {
        identifier: identifier,
        password: password,
        rememberMe: rememberMe
    };

    await login(loginData, rememberMe);
});
