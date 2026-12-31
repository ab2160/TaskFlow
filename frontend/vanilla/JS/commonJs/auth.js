export function saveToken(token, name, id, rememberMe){
    sessionStorage.setItem("jwtToken", token);
    if (rememberMe) {
        localStorage.setItem("jwtToken", token);
    } else {
        sessionStorage.setItem("jwtToken", token);
    }

    localStorage.setItem("currentName", name);
    localStorage.setItem("currentId", id);
}

export function getToken(){
    return sessionStorage.getItem("jwtToken") || localStorage.getItem("jwtToken");
}

export function getCurrentUser(){
    const id = localStorage.getItem("currentId");
    const name = localStorage.getItem("currentName");

    if(!id || !getToken())
        return null;
    return {
        id: Number(id),
        name: name
    }

}
export function isAuthenticated(){
    return getToken() !== null;
}

export function logout(){
    sessionStorage.removeItem("jwtToken");
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("currentName");
    localStorage.removeItem("currentId");
}