export interface Producto {
  id?: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
}

export interface CarritoItem {
  producto: Producto;
  cantidad: number;
}
