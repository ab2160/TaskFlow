function saveToken(token, name, id, rememberMe){
    sessionStorage.setItem("jwtToken", token);
    if (rememberMe) {
        localStorage.setItem("jwtToken", token);
    } else {
        sessionStorage.setItem("jwtToken", token);
    }

    localStorage.setItem("currentName", name);
    localStorage.setItem("currentId", id);
}

function getToken(){
    return sessionStorage.getItem("jwtToken") || localStorage.getItem("jwtToken");
}

function isAuthenticated(){
    return getToken() !== null;
}

function logout(){
    sessionStorage.removeItem("jwtToken");
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("currentName");
    localStorage.removeItem("currentId");
}