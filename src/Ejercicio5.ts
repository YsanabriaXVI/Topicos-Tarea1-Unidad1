// Ejercicio 5: Enums y Estructuras de Control

enum DiaSemana {
  Lunes = "Lunes",
  Martes = "Martes",
  Miércoles = "Miércoles",
  Jueves = "Jueves",
  Viernes = "Viernes",
  Sábado = "Sábado",
  Domingo = "Domingo",
}

 function esFinDeSemana(dia: DiaSemana): boolean {
  switch (dia) {
    case DiaSemana.Sábado:
    case DiaSemana.Domingo:
      return true;
    case DiaSemana.Lunes:
    case DiaSemana.Martes:
    case DiaSemana.Miércoles:
    case DiaSemana.Jueves:
    case DiaSemana.Viernes:
      return false;
    default: //No llegará aquí
      console.error("Dia no reconocido.");
      return false;
  }
}

// Ejemplos
console.log("¿Sábado es fin de semana?", esFinDeSemana(DiaSemana.Sábado));
console.log("¿Miércoles es fin de semana?", esFinDeSemana(DiaSemana.Miércoles)); 
