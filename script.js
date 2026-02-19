// =======================
// TASK CLASS (Rubric)
// =======================
class Task {
    constructor(id, title, priority) {
        this.id = id;
        this.title = title;
        this.priority = priority;
    }
}

// Store tasks
let tasks = [];

// =======================
// ADD TASK
// =======================
function addTask() {

    const titleInput = document.getElementById("taskTitle");
    const priorityInput = document.getElementById("priority");

    const title = titleInput.value.trim();
    const priority = priorityInput.value;

    if (title === "") {
        alert("Enter a task!");
        return;
    }

    const id = Date.now(); // unique id

    const newTask = new Task(id, title, priority);

    tasks.push(newTask);

    displayTasks();

    titleInput.value = "";
}

// =======================
// DISPLAY TASKS
// =======================
function displayTasks() {

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(task => {

        const card = document.createElement("div");

        // ⭐ Priority color applied here
        card.className = `task ${task.priority.toLowerCase()}`;

        card.innerHTML = `
            <span>
                ${task.title} - ${task.priority}
            </span>

            <button class="delete-btn"
                onclick="deleteTask(${task.id})">
                ✖
            </button>
        `;

        taskList.appendChild(card);
    });
}

// =======================
// DELETE TASK
// =======================
function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    displayTasks();
}
