const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks when page opens
document.addEventListener("DOMContentLoaded", loadTasks);

addBtn.addEventListener("click", addTask);
function showTab(tabId) {
    document.querySelectorAll(".tab-content").forEach(tab => {
        tab.classList.remove("active");
    });

    document.querySelectorAll(".tabs button").forEach(btn => {
        btn.classList.remove("active");
    });

    document.getElementById(tabId).classList.add("active");
    event.target.classList.add("active");
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    createTask(taskText);
    saveTask(taskText);
    taskInput.value = "";
}

function createTask(taskText, completed = false) {
    const li = document.createElement("li");

    if (completed) {
        li.classList.add("completed");
    }

    li.innerHTML = `
        <span onclick="toggleComplete(this)">${taskText}</span>
        <button onclick="deleteTask(this)">X</button>
    `;

    taskList.appendChild(li);
    updateCounter();
}


function deleteTask(button) {
    const li = button.parentElement;
    removeTaskFromStorage(li.firstChild.textContent.trim());
    li.remove();
}

function saveTask(task) {
    let tasks = getTasksFromStorage();
    tasks.push({ text: task, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = getTasksFromStorage();
    tasks.forEach(task => createTask(task.text, task.completed));
}


function getTasksFromStorage() {
    let tasks = localStorage.getItem("tasks");
    return tasks ? JSON.parse(tasks) : [];
}

function removeTaskFromStorage(taskText) {
    let tasks = getTasksFromStorage();
    tasks = tasks.filter(task => task !== taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function toggleComplete(span) {
    span.parentElement.classList.toggle("completed");
    updateCounter();
}
function updateCounter() {
    const total = taskList.children.length;
    const completed = document.querySelectorAll(".completed").length;

    document.getElementById("counter").textContent =
        `${completed} / ${total} tasks completed`;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
}

