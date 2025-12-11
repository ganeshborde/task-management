import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
  InjectionToken
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';
import { LoggerService } from './services/logger-service';

// 1️⃣ InjectionToken Definition
export interface AppConfig {
  apiUrl: string;
  version: string;
}

export const APP_CONFIG = new InjectionToken<AppConfig>('app.config');

// 2️⃣ Configuration object (whatever values you want)
const appConfigValue: AppConfig = {
  apiUrl: 'https://jsonplaceholder.typicode.com/todos/1',
  version: '1.0.0'
};

// 3️⃣ Your FINAL ApplicationConfig
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),

    // 4️⃣ ADD CONFIG PROVIDER HERE (Important)
    { provide: APP_CONFIG, useValue: appConfigValue },

    // ⭐ FIX: Add LoggerService here
    LoggerService
  ]
};
