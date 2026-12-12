
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  username = 'agent';
  password = 'agent@123';
  rememberMe = false;
  showPassword = false;
  message = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {

    if (!this.username || !this.password) {
      this.message = 'Please enter your username and password.';
      return;
    }

    this.message = '';
    this.isLoading = true;

    this.authService.login({
      username: this.username,
      password: this.password
    }).subscribe({

      next: () => {
        this.isLoading = false;
        this.router.navigate(['/dashboard']);
      },

      error: (error) => {
        this.isLoading = false;

        if (error.status === 401) {
          this.message = 'Invalid username or password.';
        } else {
          this.message = 'Unable to login. Please try again.';
        }
      }

    });
  }
}
