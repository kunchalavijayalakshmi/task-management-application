let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounters() {
    const todoCount = tasks.filter(t => t.status === "To Do").length;
    const progressCount = tasks.filter(t => t.status === "In Progress").length;
    const doneCount = tasks.filter(t => t.status === "Done").length;

    document.getElementById("todoCount").innerText = todoCount;
    document.getElementById("progressCount").innerText = progressCount;
    document.getElementById("doneCount").innerText = doneCount;
}

function renderTasks() {

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        let statusClass = "pending";

        if (task.status === "In Progress") {
            statusClass = "progress";
        }

        if (task.status === "Done") {
            statusClass = "completed";
        }

        taskList.innerHTML += `
        <div class="task-card">
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <p><strong>Priority:</strong> ${task.priority}</p>
            <p><strong>Due Date:</strong> ${task.dueDate}</p>

            <span class="status ${statusClass}">
                ${task.status}
            </span>

            <div class="actions">
                <button class="edit" onclick="editTask(${index})">
                    Edit
                </button>

                <button class="delete" onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        </div>`;
    });

    updateCounters();
}

function addTask() {

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const status = document.getElementById("status").value;
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value;

    if (title.trim() === "") {
        alert("Please enter task title");
        return;
    }

    tasks.push({
        title,
        description,
        status,
        priority,
        dueDate
    });

    saveTasks();
    renderTasks();

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("status").value = "To Do";
    document.getElementById("priority").value = "Medium";
    document.getElementById("dueDate").value = "";
}

function editTask(index) {

    let newTitle = prompt(
        "Edit Task Title",
        tasks[index].title
    );

    if (newTitle === null) return;

    let newDescription = prompt(
        "Edit Description",
        tasks[index].description
    );

    if (newDescription === null) return;

    let newStatus = prompt(
        "Enter Status:\nTo Do\nIn Progress\nDone",
        tasks[index].status
    );

    if (newStatus === null) return;

    let newPriority = prompt(
        "Enter Priority:\nLow\nMedium\nHigh",
        tasks[index].priority
    );

    if (newPriority === null) return;

    let newDueDate = prompt(
        "Edit Due Date (dd-mm-yyyy)",
        tasks[index].dueDate
    );

    if (newDueDate === null) return;

    tasks[index].title = newTitle;
    tasks[index].description = newDescription;
    tasks[index].status = newStatus;
    tasks[index].priority = newPriority;
    tasks[index].dueDate = newDueDate;

    saveTasks();
    renderTasks();
}

function deleteTask(index) {

    if (confirm("Delete this task?")) {

        tasks.splice(index, 1);

        saveTasks();
        renderTasks();
    }
}

renderTasks();
