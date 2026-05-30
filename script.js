let draggedTask = null;

loadTasks();

function addTask(status) {

    const input = document.getElementById(`${status}-input`);

    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Enter a task");
        return;
    }

    createTask(taskText, status);

    saveTasks();

    input.value = "";
}

function createTask(text, status) {
    const taskList = document.getElementById(`${status}-list`);

    const task = document.createElement("div");
    task.classList.add("task");

    task.setAttribute("draggable", "true");

    task.innerHTML = `
        <p>${text}</p>
        <button class="delete-btn">X</button>
    `;

    // Delete
    const deleteBtn = task.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", function () {
        task.remove();
        saveTasks();
    });

    // Drag start
    task.addEventListener("dragstart", function () {
        draggedTask = task;

    });

    // Drag end
    task.addEventListener("dragend", function () {
        draggedTask = null;

    });

    taskList.appendChild(task);
}


// Drag and Drop
const taskLists = document.querySelectorAll(".task-list");

taskLists.forEach(list => {
    list.addEventListener("dragover", function (e) {
        e.preventDefault();

    });

    list.addEventListener("drop", function (e) {
        e.preventDefault();
        if (draggedTask) {
            list.appendChild(draggedTask);
            saveTasks();
        }
    });
});


// Enter key add task
document.querySelectorAll(".add-task input").forEach(input => {
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const status = input.id.replace("-input", "");
            addTask(status);
        }
    });
});


// Save
function saveTasks() {
    const data = {
        todo: [],
        doing: [],
        done: []
    };

    document.querySelectorAll("#todo-list .task p").forEach(task =>
        data.todo.push(task.innerText)
    );

    document.querySelectorAll("#doing-list .task p").forEach(task =>
        data.doing.push(task.innerText)
    );

    document.querySelectorAll("#done-list .task p").forEach(task =>
        data.done.push(task.innerText)
    );

    localStorage.setItem("kanbanTasks", JSON.stringify(data));
}


// Load
function loadTasks() {
    const saved = localStorage.getItem("kanbanTasks");

    if (!saved) return;

    const data = JSON.parse(saved);

    data.todo.forEach(task => createTask(task, "todo"));
    data.doing.forEach(task => createTask(task, "doing"));
    data.done.forEach(task => createTask(task, "done"));
}