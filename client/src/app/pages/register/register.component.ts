import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, NgIf],
  templateUrl: './register.component.html',
})
export class RegisterComponent {

  errorMsg = '';
  showPassword = false;

  constructor(
    private authser: AuthService,
    private router: Router
  ) { }

  registerForm = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9-]{3,}\\.[a-z]{2,4}$")
    ]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  async register() {

    if (this.registerForm.invalid) {
      this.errorMsg = 'Please fill in all details correctly.';
      return;
    }

    try {

      const email = this.registerForm.value.email!;
      const password = this.registerForm.value.password!;

      const credential = await this.authser.register(email, password);
      await this.authser.saveUser(credential.user);

      alert('Registration successful');

      // ✅ redirect after register
      this.router.navigate(['/login']);

    } catch (error: any) {

      this.handleError(error.code);

    }

  }

  private handleError(errorCode: string) {
    console.error('Register Error Code:', errorCode);
    switch (errorCode) {
      case 'auth/email-already-in-use':
        this.errorMsg = 'This email is already registered.';
        break;
      case 'auth/invalid-email':
        this.errorMsg = 'Please enter a valid email address.';
        break;
      case 'auth/weak-password':
        this.errorMsg = 'Password is too weak. Use at least 6 characters.';
        break;
      case 'auth/network-request-failed':
        this.errorMsg = 'Registration failed. Please try again.';
        break;
      case 'auth/too-many-requests':
        this.errorMsg = 'Too many requests. Please try again later.';
        break;
      default:
        this.errorMsg = 'Registration failed. Please try again.';
        break;
    }
  }

}
