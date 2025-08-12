import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProductosComponent } from './components/productos/productos.component';
import { NosotrosComponent } from './components/nosotros/nosotros.component';
import { ContactoComponent } from './components/contacto/contacto.component';
import { SuscripcionComponent } from './components/suscripcion/suscripcion.component';
import { CarritoComponent } from './components/carrito/carrito.component';
import { FacturaComponent } from './components/factura/factura.component';





export const appRoutes: Routes = [
  { path: '', component: HomeComponent },
   { path: 'productos', component: ProductosComponent,},
  { path: 'nosotros', component: NosotrosComponent },
  { path: 'carrito', component: CarritoComponent, },
  { path: 'factura', component: FacturaComponent,  },
  { path: 'contacto', component: ContactoComponent },
  { path: 'suscripcion', component: SuscripcionComponent },
  { path: '**', redirectTo: '' }
];
