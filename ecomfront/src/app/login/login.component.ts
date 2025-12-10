import { Component } from '@angular/core';
import { DemoAngularMaterialModule } from "../DemoAngularMaterialModule";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../services/auth/auth.service';
import { UserStorageService } from '../services/storage/user-storage.service';

@Component({
  selector: 'app-login',
  imports: [DemoAngularMaterialModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginForm!: FormGroup;
  hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      password: [null, Validators.required],
    })
  }
  
  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

  login(): void {
    const username = this.loginForm.get('email')?.value;
    const password = this.loginForm.get('password')?.value;

    this.authService.login(username, password).subscribe({
      next: () => {
        if (UserStorageService.isCustomerLoggedIn()) {
          this.snackBar.open('Login successful', 'Close', { duration: 3000 });
          this.router.navigate(['/customer/dashboard']);
        } else {
          this.snackBar.open('Login successful', 'Close', { duration: 3000 });
          this.router.navigate(['/admin/dashboard']);
        }
      },
      error: () => {
        this.snackBar.open('Login failed', 'Close', { duration: 3000 });
        this.loginForm.reset();
      }
    })
  }
}
