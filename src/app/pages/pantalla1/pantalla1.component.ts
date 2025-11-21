import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  standalone: true,
  selector: 'app-pantalla1',
  imports: [CommonModule],
  templateUrl: './pantalla1.component.html',
  styleUrls: ['./pantalla1.component.css']
})
export class Pantalla1Component {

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
