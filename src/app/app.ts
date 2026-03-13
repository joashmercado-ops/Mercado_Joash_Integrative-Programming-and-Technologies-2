import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  // login/register toggle
  isRegisterMode: boolean = false;

  // page view controller
  view: 'login' | 'admin' | 'user' = 'login';

  // form data
  credentials = {
    email: '',
    password: ''
  };

  onLogin() {

    const { email, password } = this.credentials;

    if (email === 'admin@gmail.com' && password === 'admin') {
      this.view = 'admin';
      return;
    }

    if (email === 'user@gmail.com' && password === 'user') {
      this.view = 'user';
      return;
    }

    alert('Invalid login');
  }

  logout() {
    this.view = 'login';
    this.isRegisterMode = false;

    // clear inputs
    this.credentials.email = '';
    this.credentials.password = '';
  }

  toggleForm() {
    this.isRegisterMode = !this.isRegisterMode;
  }

}
