import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
  InjectionToken
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { LoggerService } from './services/logger-service';
import { httpInterceptor } from './core/core/http-interceptor';

// 1️⃣ InjectionToken Definition
export interface AppConfig {
  apiUrl: string;
  version: string;
}

export const APP_CONFIG = new InjectionToken<AppConfig>('app.config');

// 2️⃣ Configuration object
const appConfigValue: AppConfig = {
  apiUrl: 'https://jsonplaceholder.typicode.com/todos/1',
  version: '1.0.0'
};

// 3️⃣ ApplicationConfig
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),

    // Correct usage of HTTP interceptors
    provideHttpClient(withInterceptors([httpInterceptor])),

    { provide: APP_CONFIG, useValue: appConfigValue },

    LoggerService
  ]
};
