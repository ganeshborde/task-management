import { Directive, forwardRef, inject } from '@angular/core';
import { AbstractControl, AsyncValidator, NG_ASYNC_VALIDATORS, ValidationErrors } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { map, delay } from 'rxjs/operators';
import { UserService } from '../services/user-service';


@Directive({
  selector: '[usernameExists]',
  providers: [
    {
      provide: NG_ASYNC_VALIDATORS,
      useExisting: forwardRef(() => UsernameExistsValidator),
      multi: true
    }
  ]
})
export class UsernameExistsValidator implements AsyncValidator {

  private userService = inject(UserService);

  validate(control: AbstractControl): Observable<ValidationErrors | null> {
    const username = control.value;

    if (!username) {
      return of(null);
    }

    return this.userService.checkUsername(username).pipe(
      map(isTaken => (isTaken ? { usernameExists: true } : null))
    );
  }
}
