const readlineSync = require('readline-sync');
import { menutitle } from "../engine/ascii"

 
 export function menu() {
    console.clear();
    console.log(menutitle);

    const opciones = ['Iniciar', 'Salir'];
    const seleccion = readlineSync.keyInSelect(opciones, 'Selecciona una opción:');

    if (seleccion === 0) {
        // Opción 'Iniciar'
        return 'iniciar';
    } else if (seleccion === 1) {
        // Opción 'Salir'
        console.log('Saliendo del juego...');
        process.exit(0);
    } else {
        console.log('No seleccionaste ninguna opción. Saliendo...');
        process.exit(0);
    }
}



