import { Injectable } from '@angular/core';
import { CarritoItem, Producto } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private carrito: CarritoItem[] = [];

  obtenerCarrito(): CarritoItem[] {
    return this.carrito;
  }

  agregarProducto(producto: Producto) {
    const item = this.carrito.find(i => i.producto.id === producto.id);
    if (item) {
      item.cantidad++;
    } else {
      this.carrito.push({ producto, cantidad: 1 });
    }
  }

  eliminarProducto(id: number) {
    this.carrito = this.carrito.filter(item => item.producto.id !== id);
  }

  limpiarCarrito() {
    this.carrito = [];
  }

  calcularSubtotal(): number {
    return this.carrito.reduce((acc, item) => acc + (item.producto.precio * item.cantidad), 0);
  }
}

