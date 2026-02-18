function addTask(columnId) {
    const taskText = prompt("Enter task:");
    if (!taskText) return;

    const task = document.createElement("div");
    task.className = "task";
    task.draggable = true;
    task.id = Date.now();
    task.innerText = taskText;

    task.ondragstart = drag;

    document.querySelector(`#${columnId} .task-list`).appendChild(task);
    saveTasks();
}

function allowDrop(event) {
    event.preventDefault();
}

function drag(event) {
    event.dataTransfer.setData("text", event.target.id);
}

function drop(event) {
    event.preventDefault();
    const id = event.dataTransfer.getData("text");
    const task = document.getElementById(id);
    event.target.closest(".task-list").appendChild(task);
    saveTasks();
}

function saveTasks() {
    localStorage.setItem("kanban", document.querySelector(".board").innerHTML);
}

window.onload = function() {
    const saved = localStorage.getItem("kanban");
    if (saved) {
        document.querySelector(".board").innerHTML = saved;
    }
};
