/*import { Injectable } from '@angular/core';
import { Auth, signInWithEmailAndPassword, signOut, User } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private usuarioActual = new BehaviorSubject<User | null>(null);

  constructor(private auth: Auth, private router: Router) {
    // Mantener sesión activa cuando recargues la página
    this.auth.onAuthStateChanged(user => {
      this.usuarioActual.next(user);
    });
  }

  login(email: string, password: string): Promise<void> {
    return signInWithEmailAndPassword(this.auth, email, password)
      .then(() => {
        this.router.navigate(['/productos']);
      })
      .catch(err => {
        alert('Error al iniciar sesión: ' + err.message);
      });
  }

  logout(): Promise<void> {
    return signOut(this.auth).then(() => {
      this.router.navigate(['/login']);
    });
  }

  getUsuario(): Observable<User | null> {
    return this.usuarioActual.asObservable();
  }

  estaLogueado(): boolean {
    return this.auth.currentUser != null;
  }
}
  */
