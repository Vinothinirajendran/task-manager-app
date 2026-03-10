import Task from "./Task.js";

const API = "http://localhost:3000/tasks";

const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

form.addEventListener("submit", async (e) => {

e.preventDefault();

const name = document.getElementById("name").value;
const description = document.getElementById("description").value;

const task = new Task(name, description);

await fetch(API, {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify(task)
});

loadTasks();
form.reset();

});

async function loadTasks() {

taskList.innerHTML = "";

const res = await fetch(API);
const tasks = await res.json();

tasks.forEach(task => {

// destructuring
const { _id, name, description, status } = task;

const li = document.createElement("li");

li.innerHTML = `
<label>
<input type="checkbox" ${status === "Completed" ? "checked" : ""} onchange="toggleStatus('${_id}','${status}')">
<span class="${status === "Completed" ? "completed" : ""}">
<b>${name}</b> - ${description}
</span>
</label>

<button onclick="deleteTask('${_id}')">Delete</button>
`;

taskList.appendChild(li);

});

}

// DELETE TASK
window.deleteTask = async function(id) {

await fetch(`${API}/${id}`, {
method: "DELETE"
});

loadTasks();

}

// TOGGLE TASK STATUS
window.toggleStatus = async function(id, currentStatus) {

const newStatus = currentStatus === "Pending" ? "Completed" : "Pending";

await fetch(`${API}/${id}`, {
method: "PUT",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({ status: newStatus })
});

loadTasks();

}

// INITIAL LOAD
loadTasks();