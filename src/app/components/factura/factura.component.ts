import { Component } from '@angular/core';
import { CarritoService } from '../../services/carrito.service';
import { CarritoItem } from '../../models/producto.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-factura',
  templateUrl: './factura.component.html',
  styleUrls: ['./factura.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class FacturaComponent {
  carrito: CarritoItem[] = [];

  constructor(private carritoService: CarritoService) {
    this.carrito = this.carritoService.obtenerCarrito();
  }

  totalParcial(): number {
    return this.carrito.reduce((sum, item) => sum + item.producto.precio * item.cantidad, 0);
  }

  calcularIva(): number {
    return this.totalParcial() * 0.12; // 12% IVA
  }

  totalFinal(): number {
    return this.totalParcial() + this.calcularIva();
  }
}
