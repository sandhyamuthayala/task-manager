const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

// Render tasks
function renderTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span>${task.text}</span>
            <div class="actions">
                <span onclick="editTask(${index})">✏️</span>
                <span onclick="toggleTask(${index})">✔</span>
                <span onclick="deleteTask(${index})">🗑</span>
            </div>
        `;
        taskList.appendChild(li);
    });

    updateCounter();
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update task counter
function updateCounter() {
    const remaining = tasks.filter(t => !t.completed).length;
    counter.textContent = `${remaining} tasks remaining`;
}

// Add a task
function addTask() {
    if (!taskInput.value.trim()) return;
    tasks.push({ text: taskInput.value.trim(), completed: false });
    taskInput.value = "";
    renderTasks();
}

// Delete a task
function deleteTask(i) {
    tasks.splice(i, 1);
    renderTasks();
}

// Toggle task complete
function toggleTask(i) {
    tasks[i].completed = !tasks[i].completed;
    renderTasks();
}

// Edit a task
function editTask(i) {
    const newText = prompt("Edit task:", tasks[i].text);
    if (newText) {
        tasks[i].text = newText;
        renderTasks();
    }
}

// Set filter
function setFilter(type) {
    filter = type;
    renderTasks();
}

// Theme toggle
themeToggle.onclick = () => {
    document.body.classList.toggle("dark");
};

// Event listeners
addBtn.onclick = addTask;
taskInput.addEventListener("keypress", e => {
    if (e.key === "Enter") addTask();
});

// Initial render
renderTasks();
