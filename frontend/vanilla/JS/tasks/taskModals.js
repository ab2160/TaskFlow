import { fetchProjectMembers, createTask } from "./taskApi.js";

export function initializeTaskModals(projectId, loadTasks, project) {
    const createTaskButton = document.getElementById("create-task-button");
    const createTaskModal = document.getElementById("create-task");
    const closeTaskModalButton = document.getElementById("close-task-modal-button");
    const cancelTaskButton = document.getElementById("cancel-task-button");

    const createTaskForm = document.getElementById("create-task-form");
    const submitTaskButton = document.getElementById("submit-task-button");
    const taskAssigneeInput = document.getElementById("task-assignee-input");
    const taskFormError = document.getElementById("task-form-error");

    createTaskButton.addEventListener("click", async () => {
        createTaskForm.reset();
        taskFormError.textContent = "";
        taskFormError.hidden = true;
        createTaskModal.classList.add("open");

        taskAssigneeInput.innerHTML = '<option value ="">Unassigned</option>';
        try {
            const members = await fetchProjectMembers(projectId);
            const participants = [];
            if (project.owner) {
                participants.push(
                    {
                        id: project.owner.id,
                        name: project.owner.name,
                        username: project.owner.email
                    }
                );
            }
            members.forEach(member => {
                if (participants.some(user => String(user.id) === String(member.userId)))
                    return;
                participants.push(
                    {
                        id: member.userId,
                        name: member.name,
                        username: member.email
                    }
                );
            });
            participants.forEach(user => {
                const option = document.createElement("option");
                option.value = user.username;
                option.textContent = user.name;
                taskAssigneeInput.appendChild(option);
            });
        } catch (error) {
            console.error("Error loading task assignees:", error.message);
            taskFormError.textContent = "Unable to load project members.";
            taskFormError.hidden = false;
        }
    });

    closeTaskModalButton.addEventListener("click", () => {
        createTaskModal.classList.remove("open");
    });

    cancelTaskButton.addEventListener("click", () => {
        createTaskModal.classList.remove("open");
    });

    createTaskModal.addEventListener("click", (e) => {
        if (e.target === createTaskModal) {
            createTaskModal.classList.remove("open");
        }
    });

    createTaskForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (submitTaskButton.disabled)
            return;
        const title = document.getElementById("task-name").value.trim();
        const description = document.getElementById("task-description-input").value.trim();
        const priority = document.getElementById("task-priority-input").value;
        const deadline = document.getElementById("task-deadline-input").value;
        const assignedUsername = taskAssigneeInput.value;
        const currentTime = new Date().toTimeString().slice(0, 8);

        const taskData = {
            title,
            description,
            priority,
            dueDate: deadline ? `${deadline}T${currentTime}` : null,
            assignedUsername: assignedUsername || null
        };

        submitTaskButton.disabled = true;
        submitTaskButton.textContent = "Creating...";
        taskFormError.textContent = "";
        taskFormError.hidden = true;

        let success = false;
        try {
            await createTask(projectId, taskData);
            console.log("Creating task with data:", taskData);  
            success = true;
            createTaskModal.classList.remove("open");
            createTaskForm.reset();
        } catch (error) {
            console.error("Error creating task:", error.message);
            taskFormError.textContent = error.message;
            taskFormError.hidden = false;
        } finally {
            submitTaskButton.disabled = false;
            submitTaskButton.textContent = "Create Task";
        }
        if (success) {
            await loadTasks();
        }
    });
}