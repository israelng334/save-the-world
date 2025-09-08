const readlineSync = require('readline-sync');
import { Nave, Godzilla } from '../engine/character';
import { playAudio } from '../engine/audio';

export function verificarDespegue(
    godzilla: Godzilla,
    derechoBueno?: boolean,
    izquierdoBueno?: boolean,
    hidroPropulsor: number = 5000,
    potencia: number = 10000
): { success: boolean, destroyed: boolean } {
    // Si no se pasan los valores, preguntar al usuario
    if (typeof derechoBueno === 'undefined' || typeof izquierdoBueno === 'undefined') {
        const derecho = readlineSync.keyInYNStrict('El propulsor derecho esta en buenas condiciones?');
        derechoBueno = derecho;

        const izquierdo = readlineSync.keyInYNStrict('El propulsor izquierdo esta en buenas condiciones?');
        izquierdoBueno = izquierdo;
    }
    const poderBase = hidroPropulsor + potencia;
    if (poderBase <= 0) {
        return { success: false, destroyed: true };
    }
    const estado = (derechoBueno ? 1 : 0) + (izquierdoBueno ? 1 : 0)

    switch (estado) {
        case 2: { // ambos buenos
            const umbral = 0.75;
            if (poderBase >= umbral * potencia) {
                playAudio('rocket.mp3');
                console.log("Despegue autorizado: ambos propulsores en buena condicion.");
                return { success: true, destroyed: false };
            } else {
                console.log("Fallo: potencia insuficiente para despegue con ambos propulsores.");
                return { success: false, destroyed: true };
            }
        }
        case 1: {
            const requeridoDerecho = Math.pow(0.9, 4) / 2 * hidroPropulsor; 1
            const requeridoIzquierdo = Math.pow(0.9, 2) / 3 * potencia;
            if (derechoBueno) {
                if (poderBase >= requeridoDerecho) {
                    playAudio('rocket.mp3');
                    console.log("Despegue autorizado: solo el propulsor derecho funciona.");
                    return { success: true, destroyed: false };
                } else {
                    console.log("Fallo: potencia insuficiente para despegue con solo el propulsor derecho.");
                    return { success: false, destroyed: true };
                }
            }

            else if (izquierdoBueno) {
                if (poderBase >= requeridoIzquierdo) {
                    playAudio('rocket.mp3');
                    console.log("Despegue autorizado: solo el propulsor derecho funciona.");
                    return { success: true, destroyed: false };
                } else {
                    console.log("Fallo: potencia insuficiente para despegue con solo el propulsor derecho.");
                    return { success: false, destroyed: true };
                }
            }


        }
            break;

        case 0: // ninguno funciona
        default: {
            console.log("¡Fallo total! Ambos propulsores fuera de servicio.");
            console.log("El enemigo activa Super Charge. Los 3 ataques se multiplican x3 de poder y ataca. No hay despegue.");
            godzilla.superChargeActivo = true;
            godzilla.ataqueMultiplicador = 10;

        }

    }

    return { success: false, destroyed: false };
}


export function secuenciaDespegue(): Promise<void> {
    return new Promise(resolve => {
        const tiempoSimuladoTotal = 120;
        const escala = 5;
        const intervaloSimulado = 5;
        const intervaloReal = intervaloSimulado / escala;
        let tiempoActual = 0;

        console.log("Iniciando secuencia de despegue...");
        const intervalId = setInterval(() => {
            tiempoActual += intervaloSimulado;
            const minutos = Math.floor(tiempoActual / 60);
            const segundos = tiempoActual % 60;
            console.log(`Progreso: ${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`);
            if (tiempoActual >= tiempoSimuladoTotal) {
                clearInterval(intervalId);
                console.log("Despegue completo");
                resolve();
            }
        }, intervaloReal * 1000);
    });
}
