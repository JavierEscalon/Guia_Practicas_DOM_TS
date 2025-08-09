// - EJERCICIO 2: Calculadora Interactiva -

import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

// La definición de la clase Calculadora no cambia
class Calculadora {
    static sumar(a: number, b: number): number { return a + b; }
    static restar(a: number, b: number): number { return a - b; }
  static multiplicar(a: number, b: number): number { return a * b; }
    static dividir(a: number, b: number): number {
    if (b === 0) throw new Error("No se puede dividir por cero.");
    return a / b;
    }
  static potencia(base: number, exponente: number): number { return base ** exponente; }
    static factorial(n: number): number {
    if (n < 0) throw new Error("El factorial no está definido para números negativos.");
    if (n === 0) return 1;
    let resultado = 1;
    for (let i = 2; i <= n; i++) {
      resultado *= i;
    }
    return resultado;
    }
}

// - LOGICA DE LA APLICACIÓN DE CONSOLA -

async function iniciarCalculadoraInteractiva() {
    const rl = readline.createInterface({ input, output });

  // Bucle principal para mantener la aplicación corriendo
    while (true) {
    console.log(`
--- Calculadora Interactiva ---
Selecciona una operación:
1. Sumar
2. Restar
3. Multiplicar
4. Dividir
5. Potencia
6. Factorial
7. Salir
-----------------------------`);

    const opcion = await rl.question('Elige una opción (1-7): ');

    // Opción para salir del bucle y terminar el programa
    if (opcion === '7') {
        console.log("¡Hasta luego!");
      break; // Rompe el bucle while
    }

    try {
        switch (opcion) {
        case '1': // Sumar
            const sum1 = parseFloat(await rl.question('Introduce el primer número: '));
            const sum2 = parseFloat(await rl.question('Introduce el segundo número: '));
            console.log(`Resultado: ${Calculadora.sumar(sum1, sum2)}`);
            break;

        case '2': // Restar
            const res1 = parseFloat(await rl.question('Introduce el primer número: '));
            const res2 = parseFloat(await rl.question('Introduce el segundo número: '));
            console.log(`Resultado: ${Calculadora.restar(res1, res2)}`);
            break;

        case '3': // Multiplicar
            const mul1 = parseFloat(await rl.question('Introduce el primer número: '));
            const mul2 = parseFloat(await rl.question('Introduce el segundo número: '));
            console.log(`Resultado: ${Calculadora.multiplicar(mul1, mul2)}`);
            break;

        case '4': // Dividir
            const div1 = parseFloat(await rl.question('Introduce el dividendo: '));
            const div2 = parseFloat(await rl.question('Introduce el divisor: '));
            console.log(`Resultado: ${Calculadora.dividir(div1, div2)}`);
            break;

        case '5': // Potencia
            const base = parseFloat(await rl.question('Introduce el número base: '));
            const exp = parseFloat(await rl.question('Introduce el exponente: '));
            console.log(`Resultado: ${Calculadora.potencia(base, exp)}`);
            break;

        case '6': // Factorial
            const fact = parseInt(await rl.question('Introduce un número para el factorial: '));
            console.log(`Resultado: ${Calculadora.factorial(fact)}`);
            break;

        default:
            console.log("Opción no válida. Por favor, elige un número del 1 al 7.");
        }
    } catch (error) {
        if (error instanceof Error) {
        console.error(`\nError: ${error.message}. Inténtalo de nuevo.`);
        }
    }
    }

    // Se cierra la interfaz de readline fuera del bucle, cuando el usuario decide salir
    rl.close();
}

// Iniciar la aplicación
iniciarCalculadoraInteractiva();