// --- EJERCICIO 5: Abstracción y Herencia ---

import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

// --- DEFINICIÓN DE CLASES ---

/**
 * Clase Abstracta Persona. Sirve como un molde para otras clases.
 * No se pueden crear objetos directamente de una clase abstracta.
 */
abstract class Persona {
  // Las propiedades son 'protected' para que las clases hijas (como Empleado)
  // puedan acceder a ellas, pero desde fuera sigan siendo inaccesibles.
  protected nombre: string;
  protected apellido: string;
  protected direccion: string;
  protected telefono: string;
  protected edad: number;

  constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.direccion = direccion;
    this.telefono = telefono;
    this.edad = edad;
  }

  /**
   * Un método concreto que todas las clases hijas heredarán tal cual.
   */
  public verificarMayoriaDeEdad(): void {
    if (this.edad >= 18) {
      console.log(`${this.nombre} es mayor de edad.`);
    } else {
      console.log(`${this.nombre} es menor de edad.`);
    }
  }

  /**
   * Un método abstracto. No tiene implementación aquí.
   * Obliga a que cualquier clase hija DEBE crear su propia versión de este método.
   */
  public abstract mostrarDatosPersonales(): void;
}

/**
 * La clase Empleado hereda de Persona.
 */
class Empleado extends Persona {
  // Propiedad privada específica de Empleado
  private sueldo: number;

  constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number, sueldo: number) {
    // 1. Llama al constructor de la clase padre (Persona) para inicializar sus propiedades.
    // 'super()' SIEMPRE debe ser la primera línea en un constructor hijo.
    super(nombre, apellido, direccion, telefono, edad);
    this.sueldo = sueldo;
  }

  // Métodos específicos de la clase Empleado
  public cargarSueldo(nuevoSueldo: number): void {
    this.sueldo = nuevoSueldo;
    console.log(`\nSueldo actualizado a: $${this.sueldo.toFixed(2)}`);
  }

  public imprimirSueldo(): void {
    console.log(`   Sueldo: $${this.sueldo.toFixed(2)}`);
  }

  /**
   * Implementación OBLIGATORIA del método abstracto de Persona.
   * Aquí le damos cuerpo y funcionalidad.
   */
  public mostrarDatosPersonales(): void {
    console.log("\n--- Datos Completos del Empleado ---");
    console.log(`   Nombre: ${this.nombre} ${this.apellido}`);
    console.log(`   Edad: ${this.edad} años`);
    console.log(`   Dirección: ${this.direccion}`);
    console.log(`   Teléfono: ${this.telefono}`);
    this.imprimirSueldo(); // Llama a otro método de su propia clase
    console.log("------------------------------------");
  }
}

// --- FUNCIONES DE AYUDA PARA VALIDACIÓN ---
// (Reutilizamos las que ya creamos en el ejercicio 4)
async function solicitarTextoNoVacio(rl: readline.Interface, pregunta: string): Promise<string> {
    while (true) {
      const respuesta = await rl.question(pregunta);
      if (respuesta.trim() !== "") return respuesta;
      console.log("Error: Esta entrada no puede estar vacía.");
    }
}
async function solicitarNumeroValido(rl: readline.Interface, pregunta: string, validacion?: (n: number) => boolean): Promise<number> {
    while (true) {
      const respuesta = await rl.question(pregunta);
      const numero = parseFloat(respuesta);
      if (!isNaN(numero) && (!validacion || validacion(numero))) return numero;
      console.log("Error: Debes introducir un número válido que cumpla las condiciones.");
    }
}
async function ejecutarAccionConReintento(rl: readline.Interface, accion: () => Promise<boolean>) {
    // ... (sin cambios)
}

// --- LÓGICA DE LA APLICACIÓN DE CONSOLA (CLI) ---

async function iniciarAppRecursosHumanos() {
  const rl = readline.createInterface({ input, output });

  try {
    console.log("--- Registro de Nuevo Empleado ---");
    const nombre = await solicitarTextoNoVacio(rl, "Nombre del empleado: ");
    const apellido = await solicitarTextoNoVacio(rl, "Apellido del empleado: ");
    const direccion = await solicitarTextoNoVacio(rl, "Dirección: ");
    const telefono = await solicitarTextoNoVacio(rl, "Teléfono: ");
    const edad = await solicitarNumeroValido(rl, "Edad (debe ser mayor de 18): ", (n) => n >= 18);
    const sueldo = await solicitarNumeroValido(rl, "Sueldo inicial (debe ser positivo): ", (n) => n > 0);

    const nuevoEmpleado = new Empleado(nombre, apellido, direccion, telefono, edad, sueldo);
    console.log("\n¡Empleado creado exitosamente!");
    nuevoEmpleado.mostrarDatosPersonales();
    nuevoEmpleado.verificarMayoriaDeEdad();

    // Lógica opcional para actualizar el sueldo con reintento
    const actualizar = await solicitarOpcionValida(rl, "\n¿Desea actualizar el sueldo?", ["si", "no"]);
    if(actualizar === 'si') {
        await ejecutarAccionConReintento(rl, async () => {
            const nuevoSueldo = await solicitarNumeroValido(rl, "Introduce el nuevo sueldo (debe ser positivo): ", (n) => n > 0);
            if (nuevoSueldo > 0) {
                nuevoEmpleado.cargarSueldo(nuevoSueldo);
                return true;
            }
            return false;
        });
        nuevoEmpleado.mostrarDatosPersonales();
    }

  } catch (error) {
    if (error instanceof Error) {
        console.error(`\nError Crítico: ${error.message}`);
    }
  } finally {
      rl.close();
  }
}
// Helper que faltaba para solicitar si/no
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

// Iniciar la aplicación
iniciarAppRecursosHumanos();