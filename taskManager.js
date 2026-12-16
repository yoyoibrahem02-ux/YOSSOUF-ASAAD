export class Task {
  constructor(id, title, completed = false) {
    Object.defineProperty(this, "id", {
      value: id,
      writable: false,
      configurable: false,
      enumerable: true,
    });

    this.title = title;
    this.completed = Boolean(completed);
  }

  toggle() {
    return new Task(this.id, this.title, !this.completed);
  }
}

export class TaskManager {
  constructor(tasks = []) {
    this.tasks = Array.isArray(tasks) ? [...tasks] : [];
  }

  setTasks(tasks) {
    this.tasks = Array.isArray(tasks) ? [...tasks] : [];
    return this.tasks;
  }

  addTask(task) {
    this.tasks = [...this.tasks, task];
    return this.tasks;
  }

  removeTask(taskId) {
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
    return this.tasks;
  }

  toggleTask(taskId) {
    this.tasks = this.tasks.map((task) =>
      task.id === taskId ? task.toggle() : task
    );
    return this.tasks;
  }
}