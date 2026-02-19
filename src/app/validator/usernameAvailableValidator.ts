import { AsyncValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';
import { Observable, of, map } from 'rxjs';
// import { UserService } from '../services/user-service';

// export function usernameAvailableValidator(userService: UserService): AsyncValidatorFn {
//   return (control: AbstractControl): Observable<ValidationErrors | null> => {
//     if (!control.value) return of(null);
//     return userService.isUsernameTaken(control.value).pipe(
//       map(isTaken => (isTaken ? { usernameTaken: true } : null))
//     );
//   };
// }
