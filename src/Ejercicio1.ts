// Ejercicio 1: Interfaces, Enums y Tipos de Unión

// 1) Enum de estados del producto
enum EstadoProducto {
  Disponible,
  Agotado,
  Descontinuado,
}

// 2) Tipo de unión para el ID
type IDProducto = string | number;

// 3) Interfaz Producto
export interface Producto {
  id: IDProducto;
  nombre: string;
  precio: number;
  estado: EstadoProducto;
  descripcion?: string; 
}

// 4) Función para mostrar detalles del producto
function mostrarDetallesProducto(producto: Producto): void {
  const encabezado = "=== Detalles del Producto ===";
  const cuerpo = [
    `ID: ${producto.id}`,
    `Nombre: ${producto.nombre}`,
    `Precio: L.${producto.precio.toFixed(2)}`,
    `Estado: ${producto.estado}`,
    `Descripción: ${producto.descripcion ?? "No disponible"}`,
  ].join("\n");

  console.log(`${encabezado}\n${cuerpo}\n============================\n`);
}

// 5) Objetos de ejemplo
const producto1: Producto = {
  id: 6,
  nombre: "Camisa del FC Barcelona 2024-25",
  precio: 159.99,
  estado: EstadoProducto.Disponible,
};

const producto2: Producto = {
  id: "SP-XL-180",
  nombre: "Mochila de Sport XL 180",
  precio: 1350.50,
  estado: EstadoProducto.Agotado,
  descripcion: "Mochila de sport de alta calidad para equipos de fútbol"
};

// Invocaciones
mostrarDetallesProducto(producto1);
mostrarDetallesProducto(producto2);
