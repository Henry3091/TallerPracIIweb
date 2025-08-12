/*import { Injectable } from '@angular/core';
import { CanMatch, Route, UrlSegment, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanMatch {
  constructor(private router: Router) {}

  canMatch(route: Route, segments: UrlSegment[]): boolean {
    const role = 'admin';  // Aquí obtén el rol real de usuario (ej. desde servicio auth)
    if (role !== 'admin') {
      this.router.navigate(['/acceso-denegado']);
      return false;
    }
    return true;
  }
}
*/