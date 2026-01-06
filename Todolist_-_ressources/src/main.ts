import { TodoList } from "./todolist.js";

const todo = new TodoList();

const input = document.querySelector("#todo-input") as HTMLInputElement;
const button = document.querySelector("#add-btn") as HTMLButtonElement;
const list = document.querySelector("#todo-list") as HTMLUListElement;

button.addEventListener("click", () => {
  if (input.value.trim() === "") return;

  todo.addTask(input.value);
  input.value = "";
  render();
});

function render() {
  list.innerHTML = "";
  for (const task of todo.getTasks()) {
    const li = document.createElement("li");
    li.textContent = task.title;
    list.appendChild(li);
  }
}

render();
