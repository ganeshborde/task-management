import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService, User } from '../../../services/user/user-service';
import { RoleService, Role } from '../../../services/roles/role-service';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';
import { Location } from '@angular/common';


@Component({
  selector: 'app-user-add-component',
  templateUrl: './user-add-component.html',
  imports: [SHARED_IMPORTS],
  styleUrls: ['./user-add-component.css']
})
export class UserAddComponent implements OnInit {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  private roleService = inject(RoleService);
  private router = inject(Router);

  userForm!: FormGroup;
  roles: Role[] = [];
  loading = true;
  constructor( private location: Location) { };
  ngOnInit(): void {
    this.initForm();
    this.fetchRoles();
  }

  private initForm() {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(20)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(20)]],
      roles: [[], Validators.required] // array of role IDs
    });
  }

  fetchRoles() {
    this.roleService.getAllRoles().subscribe({
      next: (data) => {
        this.roles = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load roles', err);
        this.loading = false;
      }
    });
  }

  saveUser() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const payload = {
      name: this.userForm.value.name,
      email: this.userForm.value.email,
      password: this.userForm.value.password,
      roles: this.userForm.value.roles.map((roleId: number) => ({ id: roleId } as Role))
    };

    this.userService.createUser(payload).subscribe({
      next: () => {
        alert('User created successfully!');
        this.router.navigate(['/user']);
      },
      error: (err) => {
        console.error('Failed to create user', err);
        alert('Failed to create user');
      }
    });
  }

  // helper to access roles form control in template
  get rolesArray() {
    return this.userForm.get('roles');
  }

  goBack(): void {
    this.location.back();
  }
}
