import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_ENDPOINTS } from '../config/api-config';

export interface Task {
  id?: number;
  title: string;
  description?: string;
  dueDate?: string;
  priority?: 'Low' | 'Medium' | 'High';
  status?: string;
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({ providedIn: 'root' })
export class TaskService {

  private apiUrl = API_ENDPOINTS.TASKS;

  constructor(private http: HttpClient) {}

  // ---------------------------------------------------
  // Get all tasks
  // ---------------------------------------------------
  getAllTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  // ---------------------------------------------------
  // Get a single task by ID
  // ---------------------------------------------------
  getTaskById(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.apiUrl}/${id}`);
  }

  // ---------------------------------------------------
  // Create a new task
  // ---------------------------------------------------
 createTask(task: Partial<Task>): Observable<Task> {
  const now = new Date().toISOString(); // ISO string

  const payload: Partial<Task> = {
    title: task.title || 'Untitled Task', // must exist
    description: task.description,
    priority: task.priority || 'Low',
    status: task.status || 'Not Started',
    dueDate: task.dueDate ? new Date(task.dueDate).toISOString() : undefined,
    tags: task.tags || [],
    createdAt: now,
    updatedAt: now
  };

  return this.http.post<Task>(this.apiUrl, payload);
}


  // ---------------------------------------------------
  // Update an existing task
  // ---------------------------------------------------
  updateTask(id: number, task: Partial<Task>): Observable<Task> {
    const payload: Partial<Task> = {
      ...task,
      title: task.title || 'Untitled Task'
    };

    return this.http.put<Task>(`${this.apiUrl}/${id}`, payload);
  }

  // ---------------------------------------------------
  // Delete a task
  // ---------------------------------------------------
  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

   // ============================================
  // NEW METHOD: Get tasks by User ID
  // Maps to:  GET /api/tasks/user/{userId}
  // ============================================
  getTasksByUserId(userId: number): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}/user/${userId}`);
  }
}
