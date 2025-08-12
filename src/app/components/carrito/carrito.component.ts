import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarritoService } from '../../services/carrito.service';
import { CarritoItem } from '../../models/producto.model';
import { FacturaComponent } from '../factura/factura.component';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, FacturaComponent],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css']
})
export class CarritoComponent {
  carrito: CarritoItem[] = [];

  constructor(private carritoService: CarritoService) {
    this.carrito = carritoService.obtenerCarrito();
  }

  subtotal(): number {
    return this.carritoService.calcularSubtotal();
  }

  cantidadTotal(): number {
    return this.carrito.reduce((total, item) => total + item.cantidad, 0);
  }

  incrementarCantidad(item: CarritoItem) {
    item.cantidad++;
  }

  decrementarCantidad(item: CarritoItem) {
    if (item.cantidad > 1) {
      item.cantidad--;
    } else {
      this.eliminarItem(item);
    }
  }

  eliminarItem(item: CarritoItem) {
    this.carrito = this.carrito.filter(i => i !== item);
  }
}
