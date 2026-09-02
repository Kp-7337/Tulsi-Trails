import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, NgIf, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  errorMessage = '';
  showPassword = false;

  constructor(private authser: AuthService, private router: Router) { }

  loginForm = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9-]{3,}\\.[a-z]{2,4}$")
    ]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  async login() {
    if (this.loginForm.invalid) {
      this.errorMessage = 'Please enter valid login details.';
      return;
    }

    const email = this.loginForm.value.email!;
    const password = this.loginForm.value.password!;

    try {

      const credential = await this.authser.login(email, password);
      await this.authser.syncUser(credential.user);

      alert('Login successful');

      this.router.navigate(['/']);

    } catch (error: any) {

      console.log(error);
      this.handleError(error.code);
    }
  }

  private handleError(errorCode: string) {
    console.error('Login Error Code:', errorCode);
    switch (errorCode) {
      case 'auth/user-not-found':
        this.errorMessage = 'No user found with this email.';
        break;
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
      case 'auth/invalid-password': // Added extra case just in case
        this.errorMessage = 'Invalid password. Please try again.';
        break;
      case 'auth/invalid-email':
        this.errorMessage = 'Invalid email format.';
        break;
      case 'auth/too-many-requests':
        this.errorMessage = 'Too many failed attempts. Please try again later.';
        break;
      case 'auth/network-request-failed':
        this.errorMessage = 'Login failed. Please check your details and try again.';
        break;
      default:
        this.errorMessage = 'Something went wrong. Please check your email and password.';
        break;
    }
  }
}
