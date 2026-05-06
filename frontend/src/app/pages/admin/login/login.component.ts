import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  step: 'email' | 'otp' = 'email';
  email: string = '';
  router = inject(Router);

  requestOtp(event: Event) {
    event.preventDefault();
    const input = (event.target as HTMLFormElement).querySelector('input') as HTMLInputElement;
    if (input.value) {
      this.email = input.value;
      this.step = 'otp';
    }
  }

  verifyOtp(event: Event) {
    event.preventDefault();
    const input = (event.target as HTMLFormElement).querySelector('input') as HTMLInputElement;
    if (input.value && input.value.length === 6) {
      this.router.navigate(['/admin/dashboard']);
    } else {
      alert('El código OTP debe ser de 6 dígitos exactos por razones de seguridad.');
    }
  }
}
