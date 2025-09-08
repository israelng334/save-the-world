const readlineSync = require('readline-sync');
import { activarVeloInvisibilidad, coordenadas} from '../logic/distancia';
import { verificarDespegue } from '../logic/propulsores';
import { Nave, Godzilla } from '../engine/character';
import { playAudio } from '../engine/audio';


export async function escenaCombate(nave: Nave, godzilla: Godzilla, distancia: number): Promise<{ escaped: boolean, destroyed: boolean, distancia: number }> {
    let distanciaActual = distancia;
    if (distanciaActual < 300) {
        playAudio('roar.mp3');
    }
    let destroyed = false;
    let escaped = false;
    while (distanciaActual < 300 && !destroyed) {
        const opcion = readlineSync.question('Quieres activar sigilo (s) o intentar huir (h)? ');
        if (opcion.toLowerCase() === 's') {
            const nuevaDistancia = await activarVeloInvisibilidad(coordenadas);
            distanciaActual = nuevaDistancia;
        } else if (opcion.toLowerCase() === 'h') {
            const resultado = verificarDespegue(godzilla);
            if (resultado.success) {
                playAudio('rocket.mp3');
                console.log('¡Has logrado huir exitosamente!');
                distanciaActual = 301;
                escaped = true;
            } else if (resultado.destroyed) {
                destroyed = true;
            } else {
                console.log('¡Fallo al intentar huir! Los propulsores no funcionaron.');
                const ataque = godzilla.ataques[Math.floor(Math.random() * godzilla.ataques.length)];
                if (ataque) {
                    playAudio('attack.mp3');
                    const poderAtaque = godzilla.superChargeActivo ? ataque.poderBase * 10 : ataque.poderBase;
                    const navePoder = nave.hidroPropulsor + nave.potencia;
                    const navePoderRestante = navePoder - poderAtaque;
                    console.log(`${godzilla.nombre} ataca con ${ataque.nombre} (poder ${poderAtaque}).`);
                    console.log(`La nave pierde ${poderAtaque} de poder. Poder restante: ${navePoderRestante}`);
                    nave.hidroPropulsor = Math.max(0, nave.hidroPropulsor - poderAtaque);
                    if (navePoderRestante <= 0 || nave.hidroPropulsor <= 0) {
                        destroyed = true;
                    }
                } else {
                    console.log(`${godzilla.nombre} intenta atacar, pero no tiene ataques disponibles.`);
                }
            }
        } else {
            console.log('Opción no válida.');
        }
    }
    if (distanciaActual >= 300 && !destroyed) {
        console.log('Godzilla está lejos, puedes continuar tu misión.');
        escaped = true;
    }
    return { escaped, destroyed, distancia: distanciaActual };
}
