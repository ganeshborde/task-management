import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';
import { UserService } from '../../../services/user-service';
import { minAgeValidator } from '../../../validator/minAgeValidator';
import { usernameAvailableValidator } from '../../../validator/usernameAvailableValidator';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';

@Component({
  selector: 'app-users-component',
  standalone: true,
  imports: [SHARED_IMPORTS],
  templateUrl: './users-component.html',
  styleUrl: './users-component.css',
})
export class UsersComponent {
    userForm: FormGroup;
  cities = ['Pune', 'Mumbai', 'Nagpur', 'Delhi'];

  constructor(private fb: FormBuilder, private userService: UserService) {
    this.userForm = this.fb.group({
      username: this.fb.control(
        '',
        [Validators.required, Validators.minLength(3)],
        [usernameAvailableValidator(this.userService)]
      ),
      age: [null, [Validators.required, minAgeValidator(18)]],
      emails: this.fb.array([this.fb.control('', [Validators.required, Validators.email])]),
      city: ['Pune']
    });
  }

  get emails(): FormArray {
    return this.userForm.get('emails') as FormArray;
  }

  addEmail() {
    this.emails.push(this.fb.control('', [Validators.required, Validators.email]));
  }

  removeEmail(index: number) {
    this.emails.removeAt(index);
  }

  submitForm() {
    console.log('Form Value:', this.userForm.value);
    console.log('Form Valid:', this.userForm.valid);
  }
}
