const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks on page load
window.onload = function () {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  console.log("Loaded tasks from Local Storage:", savedTasks);
  savedTasks.forEach(task => addTaskToUI(task));
};

// Add Task
addBtn.addEventListener("click", addTask);

function addTask() {
  const task = taskInput.value.trim();
  if (task) {
    addTaskToUI(task);
    saveTask(task);
    console.log(`Task added: "${task}"`);
    taskInput.value = "";
  } else {
    console.warn("Empty task input. Nothing added.");
  }
}

// Add Task to UI
function addTaskToUI(task) {
  const li = document.createElement("li");
  li.textContent = task;

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.classList.add("delete-btn");
  delBtn.onclick = function () {
    taskList.removeChild(li);
    removeTask(task);
    console.log(`Task deleted: "${task}"`);
  };

  li.appendChild(delBtn);
  taskList.appendChild(li);
}

// Save Task to LocalStorage
function saveTask(task) {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(savedTasks));
  console.log("Current tasks in Local Storage:", savedTasks);
}

// Remove Task from LocalStorage
function removeTask(task) {
  let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks = savedTasks.filter(t => t !== task);
  localStorage.setItem("tasks", JSON.stringify(savedTasks));
  console.log("Updated tasks in Local Storage:", savedTasks);
}
