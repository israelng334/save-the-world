
const readlineSync = require('readline-sync');

export function calculardistancia(naveX: number, godzillaX: number, naveY: number, godzillaY: number) {
    const distancia = Math.sqrt((godzillaX - naveX) ** 2 + (godzillaY - naveY) ** 2)
    return distancia * 100

}

export let coordenadas: number[] = [];

export function pedirCoordenadasYDistancia(): { coordenadas: number[], distancia: number } {

    while (coordenadas.length < 4) {
        const labels = [
            "Ingresa coordenada X de la nave:",
            "Ingresa coordenada X de Godzilla:",
            "Ingresa coordenada Y de la nave:",
            "Ingresa coordenada Y de Godzilla:"
        ];
        const valorcoord: number = readlineSync.questionInt(labels[coordenadas.length]);
        if (valorcoord < 50 || valorcoord > 1000) {
            console.log("valor fuera de rango. Intenta de nuevo");
            continue;
        }
        if (coordenadas.includes(valorcoord)) {
            console.log("No puedes ingresar el mismo valor para dos coordenadas. Intenta de nuevo.");
            continue;
        }
        coordenadas.push(valorcoord);
    }
    const distancia = calculardistancia(coordenadas[0]!, coordenadas[1]!, coordenadas[2]!, coordenadas[3]!);
    console.log(`Distancia calculada: ${distancia.toFixed(2)} metros`);
    if (distancia < 300) {
        console.log("¡Cuidado! Estás demasiado cerca de Godzilla.");
    } else {
        console.log("Estás a una distancia segura de Godzilla.");
    }
    return { coordenadas, distancia };
}

export async function activarVeloInvisibilidad(coordenadas: number[]): Promise<number> {
    let nuevaCoordenadas = [...coordenadas];
    nuevaCoordenadas[2] = Math.min(1000, nuevaCoordenadas[2]! + Math.floor(Math.random() * 100 + 50));
    nuevaCoordenadas[3] = Math.min(1000, nuevaCoordenadas[3]! + Math.floor(Math.random() * 100 + 50));
    for (let i = 0; i < 10; i++) {
        setTimeout(() => console.log("."), i * 1000);
    }
    await new Promise(resolve => setTimeout(resolve, 10 * 1000));
    const nuevaDistancia = calculardistancia(nuevaCoordenadas[0]!, nuevaCoordenadas[1]!, nuevaCoordenadas[2], nuevaCoordenadas[3]);
    console.log(`Nueva distancia tras movimiento: ${nuevaDistancia.toFixed(2)} metros`);
    if (nuevaDistancia >= 300) {
        console.log("Hemos conseguido una distancia segura de Godzilla, desactivemos el velo de invisibilidad");
    } else {
        console.log("Hemos conseguido una distancia segura de Godzilla, desactivemos el velo de invisibilidad");
    }
    return nuevaDistancia;
}
