let task = [];

// get HTML elements
const input = document.getElementById("todoInput");
const addButton = document.getElementById("addTask");
const list = document.getElementById("todoList");
const clearCompletedBtn = document.getElementById("clearCompleted");

// load tasks from localStorage when page opens
window.onload = function () {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
    renderTasks();
};