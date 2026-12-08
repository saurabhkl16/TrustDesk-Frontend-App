
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './signup.html',
  styleUrl: './signup.scss'
})
export class Signup {
  fullName = '';
  email = '';
  password = '';
  confirmPassword = '';

  showPassword = false;
  showConfirmPassword = false;

  message = '';

  onSubmit(): void {
    if (
      !this.fullName.trim() ||
      !this.email ||
      !this.password ||
      !this.confirmPassword
    ) {
      this.message = 'Please fill in all fields.';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.message = 'Passwords do not match.';
      return;
    }

    if (this.password.length < 8) {
      this.message = 'Password must contain at least 8 characters.';
      return;
    }

    this.message = 'Account form submitted successfully. Backend registration will be connected later.';
  }
}
