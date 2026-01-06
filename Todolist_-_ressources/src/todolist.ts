import type { Task } from "./task.js";

export class TodoList {
  private tasks: Task[];

  constructor() {
    this.tasks = [];
  }

  addTask(title: string): void {
    const task: Task = {
      id: Date.now(),
      title,
      completed: false,
    };
    this.tasks.push(task);
  }

  toggleTask(id: number): void {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.completed = !task.completed;
    }
  }

  getTasks(): Task[] {
    return this.tasks;
  }
}
