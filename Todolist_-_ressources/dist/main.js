import { TodoList } from "./todolist.js";
const todo = new TodoList();
todo.addTask("Apprendre TypeScript");
todo.addTask("Migrer une TodoList JS → TS");
console.log(todo.getTasks());
