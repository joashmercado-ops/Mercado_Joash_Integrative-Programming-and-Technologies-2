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
  isRegisterMode: boolean = false;
  loginSuccess: boolean = false;
  
  credentials = { email: '', password: '' };

  onLogin() {
    if (this.credentials.email && this.credentials.password) {
      this.loginSuccess = true;
    }
  }

  toggleForm() {
    this.isRegisterMode = !this.isRegisterMode;
    this.loginSuccess = false;
  }
}