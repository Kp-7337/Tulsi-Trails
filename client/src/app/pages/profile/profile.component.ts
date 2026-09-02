import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  userEmail: string | null = null;
  newPassword = '';
  confirmPassword = '';
  errorMessage = '';
  successMessage = '';
  isEditing = false;

  constructor(public authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      if (user) {
        this.userEmail = user.email;
      } else {
        this.router.navigate(['/login']);
      }
    });
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
    this.errorMessage = '';
    this.successMessage = '';
    this.newPassword = '';
    this.confirmPassword = '';
  }

  async updatePassword() {
    if (!this.newPassword) {
      this.errorMessage = 'Please enter a new password.';
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    try {
      await this.authService.updateUserPassword(this.newPassword);
      this.successMessage = 'Password updated successfully!';
      this.errorMessage = '';
      this.isEditing = false;
      this.newPassword = '';
      this.confirmPassword = '';
    } catch (error: any) {
      this.errorMessage = error.message;
      this.successMessage = '';
    }
  }
}
