import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AdminService } from '../../service/admin.service';
import { Router, RouterModule } from '@angular/router';
import { DemoAngularMaterialModule } from '../../../DemoAngularMaterialModule';

@Component({
  selector: 'app-post-category',
  imports: [DemoAngularMaterialModule, ReactiveFormsModule, RouterModule],
  templateUrl: './post-category.component.html',
  styleUrl: './post-category.component.scss'
})
export class PostCategoryComponent {

  categoryForm!: FormGroup;

  constructor (
    private fb: FormBuilder,
    private router: Router,
    private snackBar: MatSnackBar,
    private adminService: AdminService
  ) {}

  ngOnInit(): void {
    this.categoryForm = this.fb.group({
      name: [null, Validators.required],
      description: [null, Validators.required],
    });
  }

  addCategory(): void {
    if (this.categoryForm.invalid) {
      this.snackBar.open('Please fill in all fields', 'Close', { duration: 3000 });
      return;
    }

    this.adminService.createCategory(this.categoryForm.value).subscribe({
      next: () => {
        this.snackBar.open('Category added successfully', 'Close', { duration: 3000 });
        this.router.navigate(['/admin/dashboard']);
      },
      error: () => {
        this.snackBar.open('Failed to add category', 'Close', { duration: 3000 });
        this.categoryForm.reset();
      }
    });
  }

}
