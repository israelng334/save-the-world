import { verificarDespegue } from '../logic/propulsores';
import {calculardistancia } from '../logic/distancia';


export class Nave {
	x: number;
	y: number;
	hidroPropulsor: number;
	potencia: number;

	constructor(x: number = 100, y: number = 100, hidroPropulsor: number = 5000, potencia: number = 10000) {
		this.x = x;
		this.y = y;
		this.hidroPropulsor = hidroPropulsor;
		this.potencia = potencia;
	}

	verificarDespegue(godzilla: Godzilla): void {
		verificarDespegue(godzilla);
	}


}


export class Godzilla {
	nombre: string = "The Killer";
	x: number;
	y: number;
	ataques: { nombre: string; poderBase: number }[] = [
		{ nombre: "Aliento atómico", poderBase: 1200 },
		{ nombre: "Rayo espiral", poderBase: 1500 },
		{ nombre: "Golpe de cola", poderBase: 900 }
	];

	superChargeActivo: boolean = false;
	ataqueMultiplicador: number = 1;

	constructor(x: number = 500, y: number = 500) {
		this.x = x;
		this.y = y;
	}

	activarSuperCharge() {
		this.superChargeActivo = true;
	}

	obtenerPoderAtaques(): { nombre: string; poder: number }[] {
		return this.ataques.map(ataque => ({
			nombre: ataque.nombre,
			poder: ataque.poderBase * (this.superChargeActivo ? this.ataqueMultiplicador : 1)
		}));
	}

	atacar() {
		const ataques = this.obtenerPoderAtaques();
		ataques.forEach(ataque => {
			console.log(`${this.nombre} usa ${ataque.nombre} con poder ${ataque.poder}`);
		});
	}

	distanciaA(nave: Nave): number {
		return calculardistancia(nave.x, this.x, nave.y, this.y);
	}
}
