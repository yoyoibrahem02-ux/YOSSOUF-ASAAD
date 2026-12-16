import { Task, TaskManager } from "./taskManager.js";
import { fetchTasks } from "./api.js";

const loadTasksBtn = document.getElementById("loadTasksBtn");
const statusMessage = document.getElementById("statusMessage");
const taskList = document.getElementById("taskList");

const taskManager = new TaskManager();

function renderTasks() {
  taskList.innerHTML = "";

  taskManager.tasks.forEach((task) => {
    const taskEl = document.createElement("div");
    taskEl.className = task.completed ? "task completed" : "task";

    const titleEl = document.createElement("span");
    titleEl.className = "task-title";
    titleEl.textContent = task.title;

    const actionsEl = document.createElement("div");
    actionsEl.className = "task-actions";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.textContent = "Toggle";
    toggleBtn.addEventListener("click", () => {
      taskManager.toggleTask(task.id);
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      taskManager.removeTask(task.id);
      renderTasks();
    });

    actionsEl.appendChild(toggleBtn);
    actionsEl.appendChild(deleteBtn);

    taskEl.appendChild(titleEl);
    taskEl.appendChild(actionsEl);

    taskList.appendChild(taskEl);
  });
}

async function handleLoadTasks() {
  statusMessage.textContent = "Loading tasks...";

  try {
    const rawData = await fetchTasks();
    const jsonString = JSON.stringify(rawData);
    const parsedData = JSON.parse(jsonString);

    const taskInstances = parsedData.map(
      (item) => new Task(item.id, item.title, item.completed)
    );

    taskManager.setTasks(taskInstances);
    renderTasks();
    statusMessage.textContent = "";
  } catch (error) {
    statusMessage.textContent = "Failed to load tasks.";
  }
}

loadTasksBtn.addEventListener("click", handleLoadTasks);