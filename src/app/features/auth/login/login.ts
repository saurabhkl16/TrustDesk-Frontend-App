
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  email = '';
  password = '';
  rememberMe = false;
  showPassword = false;
  message = '';

  onSubmit(): void {
    if (!this.email || !this.password) {
      this.message = 'Please enter your email and password.';
      return;
    }

    this.message = 'Login UI is working. Backend authentication will be connected later.';
  }
}
