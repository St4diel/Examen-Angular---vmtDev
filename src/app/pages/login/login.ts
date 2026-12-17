import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../core/services/auth';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private aut = inject(Auth);
  private router = inject(Router);

  formulario = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    contrasenia: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });

  loading = signal(false);
  errorMessage = signal('');

  onSubmit(): void{
    if (this.formulario.invalid) return;

    this.loading.set(true);
    this.errorMessage.set('');
    const {email, contrasenia} = this.formulario.getRawValue();

    this.aut.login(email, contrasenia).subscribe({
      next: () => this.router.navigate(['/productos']),
      error: (err: HttpErrorResponse) => {
        this.loading.set(false);
        this.errorMessage.set(
          err.status === 400 ? 'Correo o contraseña incorrecta' : 'No se pudo conectar con el servidor, vuelve a intentarlo'
        )
      }
    })
  }



}
