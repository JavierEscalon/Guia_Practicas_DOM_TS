// - EJERCICIO 3: Cancion Interactiva -

import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

// La definición de la clase Cancion no cambia
class Cancion {
    public titulo: string;
    public genero: string;
    private autor: string;

    constructor(titulo: string, genero: string) {
        this.titulo = titulo;
        this.genero = genero;
        this.autor = "Desconocido"; 
    }

    public setAutor(nuevoAutor: string): void {
        // Podriamos añadir validaciones aqui, por ejemplo:
        if (nuevoAutor.trim() !== "") {
        this.autor = nuevoAutor;
        } else {
        console.log("El nombre del autor no puede estar vacío.");
        }
    }

    public getAutor(): string {
        return this.autor;
    }

    public mostrarDatos(): void {
        console.log("\n--- Datos de la Canción ---");
        console.log(`Título: ${this.titulo}`);
        console.log(`Género: ${this.genero}`);
        console.log(`Autor: ${this.autor}`);
        console.log("---------------------------");
    }
}

// - LÓGICA DE LA APLICACIÓN DE CONSOLA -

async function iniciarAppCanciones() {
    const rl = readline.createInterface({ input, output });

    console.log("--- Gestor de Canciones ---");

  // 1 Solicitamos los datos iniciales para el constructor
    const titulo = await rl.question("Introduce el título de la canción: ");
    const genero = await rl.question("Introduce el género de la canción: ");

  // 2 Creamos la instancia del objeto
    const nuevaCancion = new Cancion(titulo, genero);
    console.log("\nCanción creada con autor por defecto:");
    nuevaCancion.mostrarDatos();

  // 3 Usamos el 'setter' para solicitar y asignar el autor
    const autorIngresado = await rl.question("Ahora, introduce el autor de la canción: ");
    nuevaCancion.setAutor(autorIngresado);

  // 4 Usamos el 'getter' para verificar que se guardo correctamente
    const autorObtenido = nuevaCancion.getAutor();
    console.log(`\nVerificación con getAutor(): El autor es '${autorObtenido}'.`);

  // 5 Mostramos el estado final del objeto
    console.log("\nEstado final de la canción:");
    nuevaCancion.mostrarDatos();

    rl.close();
}

// Iniciar la aplicación
iniciarAppCanciones();