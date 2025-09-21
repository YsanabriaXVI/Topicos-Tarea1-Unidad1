// Ejercicio 4: Clases y Métodos

class CuentaBancaria {
  public titular: string;
  private saldo: number;

  constructor(titular: string) {
    this.titular = titular;
    this.saldo = 0; 
  }

  depositar(monto: number): void {
    if (typeof monto !== "number" || isNaN(monto) || monto <= 0) {
      console.error("El monto a depositar debe ser un número positivo.");
      return;
    }
    this.saldo += monto;
    console.log(`Depósito exitoso de L.${monto.toFixed(2)}.`);
    this.consultarSaldo();
  }

  retirar(monto: number): void {
    if (typeof monto !== "number" || isNaN(monto) || monto <= 0) {
      console.error("El monto a retirar debe ser un número positivo.");
      return;
    }
    if (monto > this.saldo) {
      console.error("Fondos insuficientes para realizar el retiro.");
      this.consultarSaldo();
      return;
    }
    this.saldo -= monto;
    console.log(`Retiro exitoso de L.${monto.toFixed(2)}.`);
    this.consultarSaldo();
  }

  consultarSaldo(): void {
    console.log(`Saldo actual de ${this.titular}: L.${this.saldo.toFixed(2)}\n`);
  }
}


const cuenta = new CuentaBancaria("Yehudi Sanabria");
cuenta.consultarSaldo();
cuenta.depositar(200);
cuenta.retirar(50);
cuenta.retirar(200); 
cuenta.depositar(1000);
cuenta.consultarSaldo();