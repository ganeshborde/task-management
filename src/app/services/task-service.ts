import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  priority: 'Low' | 'Medium' | 'High';
}

@Injectable({ providedIn: 'root' })
export class TaskService {

  private tasks: Task[] = [
    {
      id: 1,
      title: 'Learn Angular',
      description: 'Watch tutorials, practice components, understand routing.',
      completed: false,
      priority: 'High'
    },
    {
      id: 2,
      title: 'Practice Signals',
      description: 'Implement counters and reactive data structures.',
      completed: true,
      priority: 'Medium'
    },
    {
      id: 3,
      title: 'Build Task Manager',
      description: 'Create UI for CRUD operations with routing.',
      completed: false,
      priority: 'High'
    },
    {
      id: 4,
      title: 'Write Documentation',
      description: 'Prepare README and developer documentation.',
      completed: false,
      priority: 'Low'
    },
    {
      id: 5,
      title: 'Do Testing',
      description: 'Perform manual and automated test cases.',
      completed: false,
      priority: 'Medium'
    }
  ];

  getAllTasks(): Task[] {
    return this.tasks;
  }

  getTaskById(id: number): Task | undefined {
    return this.tasks.find(t => t.id === id);
  }

  // -----------------------------------------------------------
  // ✅ NEW: Add Task Logic (only this part is added)
  // -----------------------------------------------------------
  addTask(title: string, description: string, priority: 'Low' | 'Medium' | 'High', completed: boolean = false) {
  const newTask: Task = {
    id: this.tasks.length + 1,
    title,
    description,
    priority,
    completed
  };

  this.tasks.push(newTask);
}


  updateTask(updatedTask: Task): void {
    const index = this.tasks.findIndex(t => t.id === updatedTask.id);
    if (index !== -1) {
      this.tasks[index] = updatedTask;
    }
  }


  toggleTaskStatus(taskId: number) {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
    }
  }

  deleteTask(taskId: number): void {
  this.tasks = this.tasks.filter(task => task.id !== taskId);
}


}
