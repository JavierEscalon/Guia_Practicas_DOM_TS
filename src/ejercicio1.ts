// - EJERCICIO 1: CabeceraPagina -

// Importamos el módulo 'readline' de Node.js para la entrada del usuario.
// Usamos la versión con promesas para un código más limpio con async/await.
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

    // - CLASE -

// La definición de la clase CabeceraPagina y el tipo Alineacion
// permanecen exactamente iguales que antes.
type Alineacion = 'izquierda' | 'centrado' | 'derecha';

class CabeceraPagina {
    // Atributos (Propiedades) de la clase
    // Los declaramos como 'private' para aplicar el encapsulamiento
    // Solo se pueden modificar a traves de los métodos de la clase
    private titulo: string;
    private color: string;
    private fuente: string;
    private alineacionTitulo: Alineacion;

    // El constructor inicializa las propiedades con valores por defecto
    constructor() {
    this.titulo = '';
    this.color = '';
    this.fuente = '';
    this.alineacionTitulo = 'centrado'; // Un valor por defecto razonable
    }

    // - METODOS -

    // 1er Metodo: Establece las propiedades principales de la cabecera
    public establecerPropiedades(titulo: string, color: string, fuente: string): void {
    this.titulo = titulo;
    this.color = color;
    this.fuente = fuente;
    }

    // 2do Metodo: Establece la alineacion del titulo.
    public establecerAlineacion(alineacion: Alineacion): void {
    this.alineacionTitulo = alineacion;
    }

    // 3er Metodo: Imprime todas las propiedades en la consola
    public imprimirPropiedades(): void {
    console.log("--- Propiedades de la Cabecera ---");
    console.log(`Titulo: ${this.titulo}`);
    console.log(`Color de fondo: ${this.color}`);
    console.log(`Fuente: ${this.fuente}`);
    console.log(`Alineación del Título: ${this.alineacionTitulo}`);
    console.log("-----------------------------------");
    }
}

// - FUNCION -

// Creamos una funcion asincrona para poder usar 'await' y esperar la entrada del usuario
async function iniciar() {
    // Creamos la interfaz para leer y escribir en la consola
    const rl = readline.createInterface({ input, output });

    console.log("Configurador de Cabecera de Página");

    // Solicitamos cada propiedad al usuario y esperamos su respuesta
    const titulo = await rl.question("Introduce el título de la página: ");
    const color = await rl.question("Introduce el color de fondo: ");
    const fuente = await rl.question("Introduce la fuente del texto: ");

    let alineacion: string;
    // Validamos que la alineación sea uno de los valores permitidos
    while (true) {
    alineacion = await rl.question("Introduce la alineación del título (izquierda, centrado, derecha): ");
    if (alineacion === 'izquierda' || alineacion === 'centrado' || alineacion === 'derecha') {
      break; // Si la entrada es valida, salimos del bucle
    }
    console.log("Error: La alineación debe ser 'izquierda', 'centrado' o 'derecha'. Inténtalo de nuevo.");
    }

    // Cerramos la interfaz de lectura, es importante para que el programa pueda terminar
    rl.close();


// - USO DE LA CLASE -

// 1. Creamos una instancia de la clase CabeceraPagina
const miCabecera = new CabeceraPagina();

// 2. Utilizamos sus metodos para configurar el objeto
miCabecera.establecerPropiedades(titulo, color, fuente);
miCabecera.establecerAlineacion(alineacion as Alineacion); // Afirmamos el tipo porque ya lo validamos

// 3. Imprimimos el resultado
miCabecera.imprimirPropiedades();
}

// Llamamos a nuestra función principal para que se ejecute el script.
iniciar();