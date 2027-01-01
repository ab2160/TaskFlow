import { fetchProjectResources, uploadResource, downloadResource, deleteResource } from "./resourceApi.js";

export function initializeTaskResources(projectId) {
    const resourceList = document.getElementById("task-resource-list");
    const resourceCount = document.querySelector(".resource-count");
    const resourceTemplate = document.getElementById("task-resource-template");
    const uploadButton = document.getElementById("upload-resource-button");
    const uploadArea = document.querySelector(".resource-upload-area");
    const fileInput = document.getElementById("resource-file-input");

    async function loadResources() {
        try {
            const resources = await fetchProjectResources(projectId);
            resourceList.innerHTML = "";

            resources.forEach(resource => {
                const card = resourceTemplate.content.querySelector(".task-resource-card").cloneNode(true);
                card.dataset.resourceId = resource.id;
                card.querySelector(".task-resource-name").textContent = resource.originalFileName;
                card.querySelector(".task-resource-size").textContent = `${(resource.fileSize / 1024).toFixed(2)} KB`;
                card.querySelector(".task-resource-uploader").textContent = resource.uploadedBy?.name || "Unknown";
                card.querySelector(".task-resource-date").textContent =
                    resource.uploadedAt ? new Date(resource.uploadedAt).toLocaleDateString() : "";
                card.querySelector(".download-resource-button").setAttribute("aria-label", `Download ${resource.originalFileName}`);
                card.querySelector(".delete-resource-button").setAttribute("aria-label", `Delete ${resource.originalFileName}`);
                resourceList.appendChild(card);
            });

            resourceCount.textContent = `${resources.length} ${resources.length === 1 ? "file" : "files"}`;
        } catch (error) {
            console.error("Error loading resources:", error.message);
        }
    }

    uploadButton.addEventListener("click", () => {
        fileInput.click();
    });
    uploadArea.addEventListener("click", () => {
        fileInput.click();
    });

    fileInput.addEventListener("change", async () => {
        const file = fileInput.files[0];
        if (!file)
            return;
        uploadButton.disabled = true;
        uploadButton.textContent = "Uploading...";
        try {
            await uploadResource(projectId, file);
            await loadResources();
        } catch (error) {
            console.error("Upload error:", error.message);
            alert("Unable to upload resource.");
        } finally {
            uploadButton.disabled = false;
            uploadButton.textContent = "⤒ Upload";
            fileInput.value = "";
        }
    })

    // Download and delete resource
    resourceList.addEventListener("click", async (e) => {
        const downloadButton = e.target.closest(".download-resource-button");
        const deleteButton = e.target.closest(".delete-resource-button");
        if (!downloadButton && !deleteButton) return;
        const card = e.target.closest(".task-resource-card");
        const resourceId = card.dataset.resourceId;
        const fileName = card.querySelector(".task-resource-name").textContent;

        if (downloadButton) {
            downloadButton.disabled = true;
            try {
                const blob = await downloadResource(resourceId);
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = fileName;
                document.body.appendChild(link);
                link.click();
                link.remove();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
            } catch (error) {
                console.error("Download error:", error.message);
                alert("Unable to download resource.");
            } finally {
                downloadButton.disabled = false;
            }
            return;
        }

        if (deleteButton) {
            const confirmed = confirm(`Are you sure you want to delete "${fileName}"?`);
            if (!confirmed) return;
            deleteButton.disabled = true;
            try {
                await deleteResource(resourceId);
                await loadResources();
            } catch (error) {
                console.error("Delete error:", error.message);
                alert("Unable to delete resource.");
            } finally {
                deleteButton.disabled = false;
            }
        }
    });
    loadResources();
}