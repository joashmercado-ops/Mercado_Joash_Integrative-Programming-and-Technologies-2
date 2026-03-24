import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from '../../../models/UsersModel';
import { UserService } from '../../../service/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class Users implements OnInit {

  userList: User[] = [];
  filteredUsers: User[] = [];

  success = false;
  registrationError = false;

  isEditMode = false;
  editUserId: number | null = null;

  searchText: string = '';

  userForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UserService // ✅ OOP (Abstraction)
  ) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['Student', Validators.required],
      address: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  // getters
  get name() { return this.userForm.get('name')!; }
  get email() { return this.userForm.get('email')!; }
  get password() { return this.userForm.get('password')!; }
  get role() { return this.userForm.get('role')!; }
  get address() { return this.userForm.get('address')!; }

  // LOAD USERS FROM SERVICE
  loadUsers() {
    this.userList = this.userService.getUsers();
    this.filteredUsers = [...this.userList];
  }

  // 🔍 SEARCH
  searchUser() {
    this.filteredUsers = this.userList.filter(user =>
      user.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      user.email.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  // ➕ ADD / UPDATE
  registerUser() {
    this.success = false;
    this.registrationError = false;

    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      this.registrationError = true;
      return;
    }

    const formData = this.userForm.value;

    if (this.isEditMode && this.editUserId !== null) {
      const updatedUser: User = {
        id: this.editUserId,
        ...formData,
        status: 1
      };

      this.userService.updateUser(updatedUser);
    } else {
      const newUser: User = {
        id: this.userList.length + 1,
        ...formData,
        status: 1
      };

      this.userService.addUser(newUser);
    }

    this.loadUsers();

    this.success = true;
    this.isEditMode = false;
    this.editUserId = null;

    this.userForm.reset({ role: 'Student' });
  }

  // ✏️ EDIT
  editUser(user: User) {
    this.userForm.patchValue(user);
    this.isEditMode = true;
    this.editUserId = user.id;
  }

  // ❌ DELETE
  deleteUser(id: number) {
    this.userService.deleteUser(id);
    this.loadUsers();
  }

}
