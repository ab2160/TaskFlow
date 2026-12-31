import { API_ENDPOINTS } from "../commonJs/api.js";
import { getToken } from "../commonJs/auth.js";

export function initializeProjectSearch() {
    const projectSearchInput = document.getElementById("project-search-input");
    const projectSearchResults = document.getElementById("project-search-results");

    async function searchProjects(name) {
        try {
            const response = await fetch(
                `${API_ENDPOINTS.projects}/search?name=${encodeURIComponent(name)}`,
                {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${getToken()}`
                    }
                }
            );

            if (!response.ok) {
                throw new Error(`Failed to search projects: ${response.status}`);
            }
            const projects = await response.json();
            projectSearchResults.innerHTML = "";
            if (projects.length === 0) {
                projectSearchResults.innerHTML =
                    `<p class="project-search-empty">No projects found</p>`;
                projectSearchResults.hidden = false;
                return;
            }
            projects.forEach(project => {
                const link = document.createElement("a");
                link.className = "project-search-result";
                link.href = `task.html?projectId=${project.id}`;
                link.textContent = project.name;
                projectSearchResults.appendChild(link);
            });

            projectSearchResults.hidden = false;

        } catch (error) {
            console.error("Project search error:", error.message);
        }
    }

    projectSearchInput.addEventListener("input", () => {
        const name = projectSearchInput.value.trim();
        if (name === "") {
            projectSearchResults.innerHTML = "";
            projectSearchResults.hidden = false;
            return;
        }
        searchProjects(name);
    });
}