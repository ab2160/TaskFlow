const API_BASE_URL = "http://localhost:8080/api";

export const API_ENDPOINTS = {
    login: `${API_BASE_URL}/auth/login`,
    register: `${API_BASE_URL}/auth/register`,
    projects: `${API_BASE_URL}/projects`,
    searchProjects: `${API_BASE_URL}/projects/search?name=`,
    invitations: `${API_BASE_URL}/invitations`,
    resources: `${API_BASE_URL}/resources`,
    tasks: `${API_BASE_URL}/tasks`
};