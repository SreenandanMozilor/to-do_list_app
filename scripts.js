// Load tasks from localStorage on startup, or start with an empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const input = document.getElementById("todoInput");
const addButton = document.getElementById("addTask");
const list = document.getElementById("todoList");
const clearCompletedBtn = document.getElementById("clearCompleted");

// Function to add a new task object to tasks array
function addTask() {
    const text = input.value.trim();
    if (text === "") return; // Don't add empty tasks

    const newTask = {
        id: Date.now(), // Unique ID using the current time
        text: text,
        completed: false
    };

    tasks.push(newTask);
    saveAndRender();
    input.value = ""; // Clear the input box
}

// Function to switch a task between completed and incomplete
function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    saveAndRender();
}

// Function to delete a task by filtering it out of the array
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndRender();
}

// Function to clear all completed tasks at once
function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    saveAndRender();
}

// Function to edit a task's text inline (triggered by double-click)
function editTask(id, li) {
    const textSpan = li.querySelector(".task-text");
    const currentText = textSpan.textContent;

    // Replace the text span with an input field
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = currentText;
    editInput.className = "edit-input";
    textSpan.replaceWith(editInput);
    editInput.focus();

    // Save the edit when user presses Enter or clicks away
    function saveEdit() {
        const newText = editInput.value.trim();
        if (newText !== "") {
            tasks = tasks.map(task =>
                task.id === id ? { ...task, text: newText } : task
            );
        }
        saveAndRender();
    }

    editInput.addEventListener("blur", saveEdit);
    editInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") saveEdit();
    });
}

// Helper function to save to localStorage and update the screen
function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    list.innerHTML = ""; // Clear the list to avoid duplicates

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed-item" : "";

        const dotClass = task.completed ? "completedDot" : "incompleteDot";

        li.innerHTML = `
            <span class="statusDot ${dotClass}"></span>
            <span class="task-text">${task.text}</span>
            <button class="delete-btn">Delete</button>
        `;

        // Toggle completed when clicking the dot or text
        li.querySelector(".statusDot").addEventListener("click", () => toggleTask(task.id));
        li.querySelector(".task-text").addEventListener("click", () => toggleTask(task.id));

        // Double-click on task text to edit it
        li.querySelector(".task-text").addEventListener("dblclick", (e) => {
            e.stopPropagation();
            editTask(task.id, li);
        });

        // Delete button (stopPropagation so it doesn't trigger toggleTask)
        li.querySelector(".delete-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            deleteTask(task.id);
        });

        list.appendChild(li);
    });
}

// Add task when button is clicked
addButton.addEventListener("click", addTask);

// Also add task when Enter key is pressed in the input field
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
});

// Clear all completed tasks when the button is clicked
clearCompletedBtn.addEventListener("click", clearCompleted);

// Initial render to show tasks saved in localStorage
renderTasks();