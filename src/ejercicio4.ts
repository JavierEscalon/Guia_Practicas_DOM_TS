// - EJERCICIO 4: Cuenta Bancaria -

import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

// - DEFINICION DE REGLAS DE NEGOCIO COMO CONSTANTES -
const MONTO_MINIMO_DEPOSITO = 5.00;
const SALDO_MINIMO_REQUERIDO = 5.00;

class Cuenta {
  public readonly nombre: string;
  public readonly tipoDeCuenta: string;
  public readonly numeroDeCuenta: string;
  private cantidad: number;

  constructor(nombre: string, cantidad: number, tipoDeCuenta: string, numeroDeCuenta: string) {
    // Validación dentro de la clase para hacerla más robusta e independiente
    if (cantidad <= SALDO_MINIMO_REQUERIDO) {
        throw new Error(`El saldo inicial debe ser mayor a $${SALDO_MINIMO_REQUERIDO.toFixed(2)}`);
    }
    this.nombre = nombre;
    this.cantidad = cantidad;
    this.tipoDeCuenta = tipoDeCuenta;
    this.numeroDeCuenta = numeroDeCuenta;
  }
  
    /**
    * Deposita un monto en la cuenta, devuelve true si es exitoso, false si no.
    * @param monto La cantidad de dinero a depositar
    * @returns boolean
    */
  public depositar(monto: number): boolean {
    // La cantidad a depositar debe ser mayor que el minimo
    if (monto <= MONTO_MINIMO_DEPOSITO) {
      console.log(`\nError: El valor a depositar ($${monto.toFixed(2)}) debe ser mayor a $${MONTO_MINIMO_DEPOSITO.toFixed(2)}.`);
      return false; // Indica que la operación fallo
    }
    this.cantidad += monto;
    console.log(`\nDepósito Exitoso. Nuevo saldo: $${this.cantidad.toFixed(2)}`);
    return true; // Indica que la operación fue exitosa
  }

    /**
    * Retira un monto de la cuenta, devuelve true si es exitoso, false si no
    * @param valor La cantidad de dinero a retirar
    * @returns boolean
    */
  public retirar(valor: number): boolean {
    if (valor < 5.01) {
      console.log(`\nError: El monto a retirar debe ser mayor a $5.00.`);
      return false; // Indica que la operación fallo
    }

    // El saldo restante no puede ser menor o igual que el nuevo mínimo requerido
    if ((this.cantidad - valor) <= SALDO_MINIMO_REQUERIDO) {
      console.log(`\nError: Saldo insuficiente. El saldo después del retiro no puede ser menor a $${SALDO_MINIMO_REQUERIDO.toFixed(2)}.`);
      return false; // Indica que la operación fallo
    }
    this.cantidad -= valor;
    console.log(`\nRetiro Exitoso. Saldo restante: $${this.cantidad.toFixed(2)}`);
    return true; // Indica que la operación fue exitosa
  }

  public mostrarDatos(): void {
    console.log("\n--- Datos de la Cuenta ---");
    console.log(`   Titular: ${this.nombre}`);
    console.log(`   Tipo de Cuenta: ${this.tipoDeCuenta}`);
    console.log(`   Número de Cuenta: ${this.numeroDeCuenta}`);
    console.log(`   Saldo Actual: $${this.cantidad.toFixed(2)}`);
    console.log("--------------------------");
  }

  public consultarSaldo(): number {
    return this.cantidad;
  }
}

// - FUNCIONES DE AYUDA PARA VALIDACIÓN -

/**
 * Solicita un numero de cuenta válido (1-8 dígitos positivos)
 */
async function solicitarNumeroDeCuenta(rl: readline.Interface, pregunta: string): Promise<string> {
  const regex = /^[1-9]\d{0,7}$/; // Expresion regular para 1-8 dígitos positivos
  while (true) {
    const respuesta = await rl.question(pregunta);
    if (regex.test(respuesta)) {
      return respuesta;
    }
    console.log("Error: El número de cuenta debe contener solo números positivos (máximo 8 dígitos). Inténtalo de nuevo.");
  }
}

/**
 * Solicita una opción de una lista predefinida
 */
async function solicitarOpcionValida(rl: readline.Interface, pregunta: string, opciones: string[]): Promise<string> {
  while (true) {
    const prompt = `${pregunta} (${opciones.join('/')}): `;
    const respuesta = (await rl.question(prompt)).toLowerCase().trim();
    if (opciones.includes(respuesta)) {
      return respuesta;
    }
    console.log(`Error: La opción debe ser una de las siguientes: ${opciones.join(', ')}. Inténtalo de nuevo.`);
  }
}

/**
 * Solicita un número y lo valida
 */
async function solicitarNumeroValido(rl: readline.Interface, pregunta: string, validacion?: (n: number) => boolean): Promise<number> {
  while (true) {
    const respuesta = await rl.question(pregunta);
    const numero = parseFloat(respuesta);
    if (!isNaN(numero) && (!validacion || validacion(numero))) {
      return numero;
    }
    console.log("Error: Debes introducir un número válido que cumpla las condiciones. Inténtalo de nuevo.");
  }
}

  /**
  * Ejecuta una acción y pregunta al usuario si desea reintentar en caso de fallo
  * @param rl La interfaz de readline
  * @param accion La función a ejecutar, que debe devolver true en éxito o false en fallo
  */
async function ejecutarAccionConReintento(rl: readline.Interface, accion: () => Promise<boolean>) {
  let exito = false;
  while (!exito) {
    exito = await accion(); // Ejecuta la acción
    if (!exito) {
      const reintentar = await solicitarOpcionValida(rl, "¿Desea reintentar la operación?", ["si", "no"]);
      if (reintentar === 'no') {
        break; // Sale del bucle de reintento y vuelve al menú principal
      }
    }
  }
}

// - LOGICA DE LA APLICACIÓN DE CONSOLA -

async function iniciarAppBancaria() {
  const rl = readline.createInterface({ input, output });
  try {
    console.log("--- Creación de Nueva Cuenta Bancaria ---");
    const nombre = await solicitarTextoNoVacio(rl, "Introduce tu nombre completo: ");
    const tipoDeCuenta = await solicitarOpcionValida(rl, "Introduce el tipo de cuenta", ["ahorro", "corriente"]);
    const numeroDeCuenta = await solicitarNumeroDeCuenta(rl, "Introduce el número de cuenta (1-8 dígitos positivos): ");
    const cantidadInicial = await solicitarNumeroValido(rl, `Introduce el saldo inicial (debe ser mayor a $${SALDO_MINIMO_REQUERIDO.toFixed(2)}): `, (n) => n > SALDO_MINIMO_REQUERIDO);

    const cuentaUsuario = new Cuenta(nombre, cantidadInicial, tipoDeCuenta, numeroDeCuenta);
    console.log("\n¡Cuenta creada exitosamente!");

    while (true) {
      console.log(`
--- Menú de Operaciones ---
Saldo Actual: $${cuentaUsuario.consultarSaldo().toFixed(2)}
1. Depositar
2. Retirar
3. Mostrar Datos de la Cuenta
4. Salir
---------------------------`);

      const opcion = await rl.question('Elige una opción (1-4): ');

      if (opcion === '4') {
        console.log("Gracias por utilizar nuestros servicios. ¡Hasta luego!");
        break;
      }

      switch (opcion) {
        case '1':
          await ejecutarAccionConReintento(rl, async () => {
            const monto = await solicitarNumeroValido(rl, `Monto a depositar (debe ser > $${MONTO_MINIMO_DEPOSITO.toFixed(2)}): `, (n) => n > 0);
            return cuentaUsuario.depositar(monto);
          });
          break;
        
        case '2':
          await ejecutarAccionConReintento(rl, async () => {
            const monto = await solicitarNumeroValido(rl, "Monto a retirar: ", (n) => n > 0);
            return cuentaUsuario.retirar(monto);
          });
          break;

        case '3':
          cuentaUsuario.mostrarDatos();
          break;
      
        default:
          console.log("Opción no válida. Por favor, elige una opción del menú.");
      }
    }
  } catch (error) {
    if (error instanceof Error) {
        console.error(`\nError Crítico: ${error.message}. El programa se cerrará.`);
    }
  } finally {
      rl.close();
  }
}

// Helper que faltaba en el bloque anterior
async function solicitarTextoNoVacio(rl: readline.Interface, pregunta: string): Promise<string> {
    while (true) {
      const respuesta = await rl.question(pregunta);
      if (respuesta.trim() !== "") {
        return respuesta;
      }
      console.log("Error: Esta entrada no puede estar vacía. Inténtalo de nuevo.");
    }
}

iniciarAppBancaria();