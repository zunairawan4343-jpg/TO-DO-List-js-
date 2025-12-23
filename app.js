const addBtn = document.querySelector("#add-btn");
const inputField = document.querySelector("#inp-field");
const taskBox = document.querySelector(".task-box");


let arr = [];


addBtn.addEventListener("click", addTask);


inputField.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});



function addTask() {
  const taskText = inputField.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  arr.push(taskText);
  console.log(arr);

  inputField.value = "";

  addTaskToDOM(taskText);
}

function addTaskToDOM(task) {
  const div = document.createElement("div");
  div.className =
    "opt-sys flex items-center justify-between border border-gray-400 rounded-lg px-4 py-2 mb-2";

  const span = document.createElement("span");
  span.innerText = task;

  const dltBtn = document.createElement("button");
  dltBtn.innerText = "Delete";
  dltBtn.className = "dlt-btn text-red-500 hover:underline";

  dltBtn.addEventListener("click", () => {
    
    removeTask(task, div);

  });

  div.appendChild(span);
  div.appendChild(dltBtn);
  taskBox.appendChild(div);
}


function removeTask(task, element) {
  const index = arr.indexOf(task);
  if (index !== -1) {
    arr.splice(index, 1);
  }

  element.remove();

  console.log("Deleted:", task);
  console.log("Updated Array:", arr);
}
