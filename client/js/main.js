import Task from "./Task.js";

const API = "http://localhost:3000/tasks";

const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

form.addEventListener("submit", async (e)=>{

e.preventDefault();

const name = document.getElementById("name").value;
const description = document.getElementById("description").value;
const dueDate = document.getElementById("dueDate").value;

const task = new Task(name, description, dueDate);

await fetch(API,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify(task)
});

loadTasks();
form.reset();

});


async function loadTasks(){

taskList.innerHTML="";

const res = await fetch(API);
const tasks = await res.json();

tasks.forEach(task=>{

const {_id,name,description,status,dueDate} = task;

const li = document.createElement("li");

li.innerHTML = `
<label>
<input type="checkbox" ${status === "Completed" ? "checked" : ""} onchange="toggleStatus('${_id}','${status}')">
<span class="${status === "Completed" ? "completed" : ""}">
<b>${name}</b> - ${description} <br>
<small>Due: ${dueDate}</small>
</span>
</label>

<button onclick="deleteTask('${_id}')">Delete</button>
`;

taskList.appendChild(li);

});

updateTaskCounter(tasks);

}


function updateTaskCounter(tasks){

const total = tasks.length;
const completed = tasks.filter(t => t.status === "Completed").length;

taskCount.innerText = `Total Tasks: ${total} | Completed: ${completed}`;

}


window.deleteTask = async function(id){

await fetch(`${API}/${id}`,{
method:"DELETE"
});

loadTasks();

}


window.toggleStatus = async function(id,status){

const newStatus = status === "Completed" ? "Pending" : "Completed";

await fetch(`${API}/${id}`,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({status:newStatus})
});

loadTasks();

}

loadTasks();