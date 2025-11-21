import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  standalone: true,
  selector: 'app-pantalla2',
  imports: [CommonModule],
  templateUrl: './pantalla2.component.html',
  styleUrls: ['./pantalla2.component.css']
})
export class Pantalla2Component {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  irAlInicio() {
    this.router.navigate(['/dashboard']);  // 👈 vuelve al dashboard
  }
  logout() {
    this.authService.cerrarSesion();
    this.router.navigate(['/login']);
  }
}
