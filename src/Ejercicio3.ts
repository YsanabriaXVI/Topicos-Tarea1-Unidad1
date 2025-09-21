// Ejercicio 3: Arrays

 function repetirNombre(nombre: string, veces: number): string[] {
  if (veces < 0) {
    console.error("El parámetro 'veces' debe ser un mayor o igual a cero.");
    return [];
  }
  return Array(veces).fill(nombre);
}


console.log(repetirNombre("Juan", 3)); 
console.log(repetirNombre("Yehudi", 16)); 
console.log(repetirNombre("Ana", 0));  
