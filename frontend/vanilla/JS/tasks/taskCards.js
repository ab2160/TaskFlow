import { getAvatarColor } from "../commonJs/avatar.js";

export function getTaskColumn(status) {
    switch (status?.toUpperCase()) {
        case "TODO":
            return document.getElementById("todo-task-list");

        case "IN_PROGRESS":
            return document.getElementById("in-progress-task-list");

        case "DONE":
            return document.getElementById("done-task-list");

        default:
            return null;
    }
}

export function createTaskCard(task) {
    const template = document.getElementById("task-card-template");
    const card = template.content.querySelector(".task-card").cloneNode(true);
    card.dataset.taskId = task.id;
    card.querySelector(".task-title").textContent = task.title;
    card.querySelector(".task-description").textContent = task.description || "No description";
    card.querySelector(".task-priority").value = task.priority || "MEDIUM";
    const deadline = card.querySelector(".task-deadline");

    if (task.dueDate) {
        const date = new Date(task.dueDate);
        deadline.textContent = `📆︎ ${date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        })}`;
    } else {
        deadline.textContent = "No deadline";
    }
    const assignee = task.assignedUser;
    const avatar = card.querySelector(".member-avatar");
    const assigneeName = card.querySelector(".task-assignee");
    if (assignee) {
        const name = assignee.name;
        avatar.textContent = name.charAt(0).toUpperCase();
        avatar.style.backgroundColor = getAvatarColor(assignee.id);
        avatar.hidden = false;
        assigneeName.textContent = name;
    } else {
        avatar.hidden = true;
        assigneeName.textContent = "Unassigned";
    }
    return card;
}

export function displayTaskSteps(card, steps) {
    const template = document.getElementById("task-step-template");
    const stepList = card.querySelector(".task-steps-list");
    stepList.innerHTML = "";
    let completedSteps = 0;
    steps.forEach(step => {
        const stepElement = template.content.querySelector(".task-step").cloneNode(true);
        stepElement.dataset.stepId = step.id;
        stepElement.querySelector(".task-step-title").textContent = step.title;
        const checkbox = stepElement.querySelector(".task-step-checkbox");
        checkbox.checked = step.completed === true;
        checkbox.disabled = true;
        if (checkbox.checked) {
            completedSteps++;
        }
        stepList.appendChild(stepElement);
    });
    card.querySelector(".task-step-progress").textContent = `${completedSteps}/${steps.length} steps`;
}

export function updateTaskCounts() {
    document.querySelectorAll(".task-management-panel > section")
        .forEach(section => {
            const taskList = section.querySelector(".task-list");
            const countElement = section.querySelector(".task-count");
            if (taskList && countElement) {
                countElement.textContent =
                    taskList.querySelectorAll(".task-card").length;
            }
        });
}

export function updateProjectProgress() {
    const totalTasks = document.querySelectorAll(".task-list .task-card").length;
    const completedTasks = document.querySelectorAll("#done-task-list .task-card").length;
    const progressBar = document.getElementById("project-progress");
    const progressPercentage = document.getElementById("progress-percentage");
    const progressSummary = document.querySelector(".progress-summary");

    const percentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
    progressBar.max = totalTasks || 1;
    progressBar.value = completedTasks;
    progressPercentage.textContent = `${percentage}%`;
    progressSummary.textContent = `${completedTasks} of ${totalTasks} tasks complete`;
}