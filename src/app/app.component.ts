import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { NavBarComponent } from './shared/nav-bar/nav-bar.component';
import { FooterComponent } from './shared/footer/footer.component';

import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common'; // << importa CommonModule

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavBarComponent,
    FooterComponent,
    HttpClientModule,
    CommonModule  // << agrega CommonModule aquí para usar *ngIf
  ],
  templateUrl: './app.component.html',
})
export class AppComponent {
  constructor(public router: Router) {}

  shouldShowLayout(): boolean {
    return this.router.url !== '/login';
  }
}
