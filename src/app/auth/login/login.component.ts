import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, Usuario } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  // 👇 IMPORTANTE: plural y ruta correcta
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  username: string = '';
  password: string = '';
  errorMsg: string = '';

 showPassword: boolean = false; 

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

   togglePasswordVisibility() {     //Ojito de la contraseña
    this.showPassword = !this.showPassword;
  }
  onLogin() {
    this.errorMsg = '';

    if (!this.username || !this.password) {
      this.errorMsg = 'Ingrese usuario y contraseña';
      return;
    }

    this.authService.login(this.username, this.password)
      .subscribe({
        next: (usuario: Usuario | null) => {
          if (usuario) {
            this.authService.guardarSesion(usuario);
            this.router.navigate(['/dashboard']);
          } else {
            this.errorMsg = 'Usuario o contraseña incorrectos';
          }
        },
        error: () => {
          this.errorMsg = 'Error al validar las credenciales';
        }
      });
  }
}
