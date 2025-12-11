import { Injectable } from '@angular/core';
import { of, delay } from 'rxjs';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private takenUsernames = ['admin', 'superuser'];
  private takenNames = ['admin', 'superuser', 'ganesh'];

  isUsernameTaken(username: string): Observable<boolean> {
    const isTaken = this.takenUsernames.includes(username);
    return of(isTaken).pipe(delay(1000)); // simulate HTTP delay

  }

  checkUsername(name: string): Observable<boolean> {
    const exists = this.takenNames.includes(name.toLowerCase());
    return of(exists).pipe(delay(1000)); // simulate server call
  }
}

