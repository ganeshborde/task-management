// app/services/api-service.ts
import { Injectable, Inject } from '@angular/core';
import { LoggerService } from './logger-service';
import { HttpClient } from '@angular/common/http';
import { APP_CONFIG, AppConfig } from '../app.config';

@Injectable({
  providedIn: 'root' // singleton
})
export class ApiService {
  constructor(
    @Inject(APP_CONFIG) private config: AppConfig,
    private logger: LoggerService,
    private http: HttpClient
  ) {}

  getData() {
    this.logger.log(`Fetching data from: ${this.config.apiUrl}`);
    console.log(`App version: ${this.config.version}`);
    
    this.http.get(`${this.config.apiUrl}`).subscribe({
      next: data => console.log('HTTP Data:', data),
      error: err => console.error('HTTP Error:', err)
    });
      return this.http.get(`${this.config.apiUrl}`);
  }

  createDemo(data: any) {
  return this.http.post("https://jsonplaceholder.typicode.com/posts", data);
}

     
   
}
