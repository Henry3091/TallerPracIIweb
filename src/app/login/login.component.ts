import { Component } from '@angular/core';
/*import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.authService.login(this.email, this.password)
      .then(() => {
        // Redirección si el login fue exitoso
        this.router.navigate(['/productos']);
      })
      .catch(error => {
        console.error('Error en login:', error);
        alert('Credenciales incorrectas o error en el login');
      });
  }
}
*/