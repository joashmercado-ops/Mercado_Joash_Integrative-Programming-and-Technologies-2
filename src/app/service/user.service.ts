import { Injectable } from '@angular/core';
import { User } from '../models/UsersModel';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  // 🔒 Encapsulation (private data)
  private userList: User[] = [
    { id: 1, name: 'Test 1', email: 'test1@gmail.com', password: '123456', role: 'Student', status: 1, address: 'Dulag' },
    { id: 2, name: 'Test 2', email: 'test2@gmail.com', password: '123456', role: 'Admin', status: 1, address: 'Cebu' }
  ];

  // 📦 Abstraction methods
  getUsers(): User[] {
    return [...this.userList];
  }

  addUser(user: User) {
    this.userList.push(user);
  }

  updateUser(updatedUser: User) {
    const index = this.userList.findIndex(u => u.id === updatedUser.id);
    if (index !== -1) {
      this.userList[index] = updatedUser;
    }
  }

  deleteUser(id: number) {
    this.userList = this.userList.filter(user => user.id !== id);
  }
}
