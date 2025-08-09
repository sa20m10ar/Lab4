// Task management application
class TodoApp {
  constructor() {
    this.tasks = [];
    this.taskIdCounter = 0;
    this.init();
  }

  init() {
    this.loadTasks();
    this.bindEvents();
    this.renderTasks();
  }

  bindEvents() {
    const addBtn = document.getElementById("addBtn");
    const taskInput = document.getElementById("taskInput");

    // Add task on button click
    addBtn.addEventListener("click", () => this.addTask());

    // Add task on Enter key press
    taskInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.addTask();
      }
    });
  }

  addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
      alert("Please enter a task!");
      return;
    }

    if (taskText.length > 100) {
      alert("Task is too long! Please keep it under 100 characters.");
      return;
    }

    const newTask = {
      id: ++this.taskIdCounter,
      text: taskText,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    this.tasks.push(newTask);
    taskInput.value = "";
    this.saveTasks();
    this.renderTasks();
  }

  toggleTask(taskId) {
    const task = this.tasks.find((t) => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
      this.saveTasks();
      this.renderTasks();
    }
  }

  deleteTask(taskId) {
    if (confirm("Are you sure you want to delete this task?")) {
      this.tasks = this.tasks.filter((t) => t.id !== taskId);
      this.saveTasks();
      this.renderTasks();
    }
  }

  renderTasks() {
    const taskList = document.getElementById("taskList");

    if (this.tasks.length === 0) {
      taskList.innerHTML =
        '<div class="empty-state">No tasks yet. Add one above!</div>';
      return;
    }

    taskList.innerHTML = "";

    this.tasks.forEach((task) => {
      const taskItem = document.createElement("div");
      taskItem.className = "task-item";

      taskItem.innerHTML = `
                <div class="task-done">
                    <input 
                        type="checkbox" 
                        id="task-${task.id}"
                        ${task.completed ? "checked" : ""}
                        onchange="todoApp.toggleTask(${task.id})"
                    >
                </div>
                <div class="task-content ${task.completed ? "completed" : ""}">
                    ${this.escapeHtml(task.text)}
                </div>
                <div class="task-delete">
                    <button 
                        class="delete-btn" 
                        onclick="todoApp.deleteTask(${task.id})"
                        title="Delete task"
                    >
                        🗑️
                    </button>
                </div>
            `;

      taskList.appendChild(taskItem);
    });
  }

  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  saveTasks() {
    try {
      const tasksData = {
        tasks: this.tasks,
        taskIdCounter: this.taskIdCounter,
      };
      // In a real application, you would save to localStorage or a server
      // For this demo, we'll just keep tasks in memory during the session
      console.log("Tasks saved:", tasksData);
    } catch (error) {
      console.error("Error saving tasks:", error);
    }
  }

  loadTasks() {
    try {
      // In a real application, you would load from localStorage or a server
      // For this demo, we'll start with some sample tasks
      this.tasks = [
        {
          id: 1,
          text: "Practice JS More",
          completed: false,
          createdAt: new Date().toISOString(),
        },
        {
          id: 2,
          text: "Go to Gym",
          completed: false,
          createdAt: new Date().toISOString(),
        },
      ];
      this.taskIdCounter = 2;
    } catch (error) {
      console.error("Error loading tasks:", error);
      this.tasks = [];
      this.taskIdCounter = 0;
    }
  }

  // Utility method to get task statistics
  getStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter((t) => t.completed).length;
    const pending = total - completed;

    return {
      total,
      completed,
      pending,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }
}

// Initialize the app when the DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.todoApp = new TodoApp();
});

// Optional: Add some helpful functions for debugging
window.getTaskStats = () => {
  if (window.todoApp) {
    console.table(window.todoApp.getStats());
  }
};

window.clearAllTasks = () => {
  if (window.todoApp && confirm("Are you sure you want to clear all tasks?")) {
    window.todoApp.tasks = [];
    window.todoApp.saveTasks();
    window.todoApp.renderTasks();
  }
};
