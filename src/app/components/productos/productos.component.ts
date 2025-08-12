import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http'; // 👈 Importa HttpClientModule
import { ProductoService, Producto } from '../../services/producto.service';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule], // 👈 Agrégalo aquí
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent {
  productos: Producto[] = [];

  nuevoProducto: Producto = {
    nombre: '',
    descripcion: '',
    precio: 0,
    imagen: ''
  };

  productoEnEdicion?: Producto;

  constructor(
    private productoService: ProductoService,
    private carritoService: CarritoService
  ) {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productoService.getProductos().subscribe(data => {
      this.productos = data;
    });
  }

  crearProducto() {
    if (this.productoEnEdicion) {
      // Actualizar producto
      this.productoService.actualizarProducto(this.nuevoProducto).subscribe(() => {
        this.limpiarFormulario();
        this.cargarProductos();
        this.productoEnEdicion = undefined;
      });
    } else {
      // Crear producto nuevo
      this.productoService.crearProducto(this.nuevoProducto).subscribe(() => {
        this.limpiarFormulario();
        this.cargarProductos();
      });
    }
  }

  editarProducto(producto: Producto) {
    this.productoEnEdicion = { ...producto };
    this.nuevoProducto = { ...producto };
  }

  eliminarProducto(id: number) {
    this.productoService.eliminarProducto(id).subscribe(() => {
      this.cargarProductos();
    });
  }

  limpiarFormulario() {
    this.nuevoProducto = {
      nombre: '',
      descripcion: '',
      precio: 0,
      imagen: ''
    };
  }

  // ======= FUNCIONES PARA EL CARRITO =======

  cantidadEnCarrito(producto: Producto): number {
    const item = this.carritoService.obtenerCarrito().find(i => i.producto.id === producto.id);
    return item ? item.cantidad : 0;
  }

  agregarAlCarrito(producto: Producto) {
    this.carritoService.agregarProducto(producto);
  }

  incrementar(producto: Producto) {
    this.carritoService.agregarProducto(producto);
  }

  decrementar(producto: Producto) {
    const item = this.carritoService.obtenerCarrito().find(i => i.producto.id === producto.id);
    if (item) {
      if (item.cantidad > 1) {
        item.cantidad--;
      } else {
        // Si queda 0, eliminar del carrito
        this.carritoService.eliminarProducto(producto.id!);
      }
    }
  }
}
