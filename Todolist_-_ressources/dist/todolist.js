export class TodoList {
    constructor() {
        this.tasks = [];
    }
    addTask(title) {
        const task = {
            id: Date.now(),
            title,
            completed: false,
        };
        this.tasks.push(task);
    }
    toggleTask(id) {
        const task = this.tasks.find((t) => t.id === id);
        if (task) {
            task.completed = !task.completed;
        }
    }
    getTasks() {
        return this.tasks;
    }
}
