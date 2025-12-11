// app/services/logger-service.ts
import { Injectable } from '@angular/core';

@Injectable()
export class LoggerService {
  log(message: string) {
    console.log('LoggerService:', message);
  }
}
