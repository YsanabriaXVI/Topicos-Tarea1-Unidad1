// Ejercicio 2: Interfaces y Objetos


 interface Usuario {
  nombre: string;
  edad: number;
  email?: string;
}

// Objeto que cumple la interfaz
const usuario1: Usuario = {
  nombre: "María del Rosario",
  edad: 22,
  email: "maria.del.rosario@gmail.com",
};

const usuario2: Usuario = {
  nombre: "Lamine Yamal",
  edad: 18,
};

// Función para imprimir usuario
 function imprimirUsuario(u: Usuario): void {
  console.log("=== Usuario ===");
  console.log(`Nombre: ${u.nombre}`);
  console.log(`Edad: ${u.edad}`);
  console.log(`Email: ${u.email ?? "No proporcionado"}`);
  console.log("================\n");
}

// Pruebas
imprimirUsuario(usuario1);
imprimirUsuario(usuario2);