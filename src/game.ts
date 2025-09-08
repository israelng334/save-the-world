
import { Nave, Godzilla } from './engine/character';
import { narrativaInicio } from './scenes/inicio';
import { menu } from "./scenes/menu";
import { pedirCoordenadasYDistancia } from './logic/distancia';
import { escenaCombate } from './scenes/combate';
import { verificarDespegue, secuenciaDespegue} from './logic/propulsores';
import { CodigoSeguridad } from './logic/codigoSeguridad';
import {narrativaVictoria} from './scenes/victoria';
import { narrativaDerrota } from './scenes/derrota';

async function startGame() {


    const seleccion = menu();
    if (seleccion === 'iniciar') {

        const nave = new Nave;
        const godzilla = new Godzilla;
        narrativaInicio();
        let autorizado = false;
        let distanciaFinal = 0;
        let naveDestruida = false;
        // Stay in combat until distance > 300 or destroyed
        do {
            const { coordenadas, distancia } = pedirCoordenadasYDistancia();
            distanciaFinal = distancia;
            // Combat loop
            if (distanciaFinal < 300) {
                const combateResultado = await escenaCombate(nave, godzilla, distanciaFinal);
                if (combateResultado.destroyed) {
                    narrativaDerrota();
                    naveDestruida = true;
                    break;
                }
                distanciaFinal = combateResultado.distancia;
            }
            if (distanciaFinal > 300 && !naveDestruida) {
                const despegueResultado = verificarDespegue(godzilla);
                if (despegueResultado.destroyed) {
                    narrativaDerrota();
                    naveDestruida = true;
                    break;
                }
                autorizado = despegueResultado.success;
            } else if (!naveDestruida) {
                console.log('La distancia no es suficiente para intentar el despegue.');
            }
        } while (!autorizado && !naveDestruida);

        if (!naveDestruida) {
            CodigoSeguridad();
            await secuenciaDespegue();
            narrativaVictoria();
        }


    }
}

startGame();

