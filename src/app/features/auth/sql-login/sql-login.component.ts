import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { SqlAuthService } from '../../../core/services/sql-auth.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-sql-login.component',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
  ],
  templateUrl: './sql-login.component.html',
  styleUrl: './sql-login.component.css',
})
export class SqlLoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(SqlAuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  form: FormGroup = this.fb.group({
    user: ['', Validators.required],        // login_sql
    password: ['', Validators.required],    // password SQL
  });

  loading = false;
  errorMessage = '';

  onSubmit(): void {
    if (this.form.invalid || this.loading) {
      this.form.markAllAsTouched();
      return;
    }

    const { user, password } = this.form.value;

    this.loading = true;
    this.errorMessage = '';

    this.auth.login(user, password).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.success) {
          this.snackBar.open(res.message || 'Conexión exitosa', 'OK', {
            duration: 2000,
          });
          this.router.navigate(['/correlativos']);
        } else {
          this.errorMessage = res.message || 'No se pudo iniciar sesión';
        }
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage =
          err?.error?.message ||
          err?.error?.sqlMessage ||
          'Error al conectar con el backend';
      },
    });
  }
}
