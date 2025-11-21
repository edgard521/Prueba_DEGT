import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Usuario {
  id: number;
  username: string;
  password: string;
  nombre: string;
  rol: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  
  private usuariosUrl = 'usuarios.json';

  constructor(private http: HttpClient) {}

  /** Obtiene todos los usuarios del archivo JSON */
  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.usuariosUrl);
  }

  /** Valida usuario y contraseña contra el JSON */
  login(username: string, password: string): Observable<Usuario | null> {
    return this.getUsuarios().pipe(
      map((usuarios) =>
        usuarios.find(
          (u) => u.username === username && u.password === password
        ) || null
      )
    );
  }

  guardarSesion(usuario: Usuario) {
    localStorage.setItem('usuario', JSON.stringify(usuario));
  }

  cerrarSesion() {
    localStorage.removeItem('usuario');
  }

  obtenerUsuarioActual(): Usuario | null {
    const data = localStorage.getItem('usuario');
    return data ? JSON.parse(data) : null;
  }
}
