const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("task-list");
const count = document.getElementById("count");

// Load using the same key that save() writes to
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const text = document.createElement("span");
    text.textContent = task.title;
    text.addEventListener("click", () => {
      task.done = !task.done;
      save();
      render();
    });

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      tasks.splice(index);
      save();
      render();
    });

    li.append(text, del);
    list.appendChild(li);
  });
  count.textContent = tasks.length;
}

function addTask(){
  tasks.push({ title: input.value, done: false });
  save();
  render();
}

addBtn.addEventListener("click", addTask);

render();
