"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class poo {
    //constructor
    constructor(_codigo, _nombre, _edad, _laboratorio, _parcial) {
        this.codigo = _codigo;
        this.nombre = _nombre;
        this.edad = _edad;
        this.laboratorio = _laboratorio;
        this.parcial = _parcial;
    }
    //metodo 1 
    mostrarDatos() {
        console.log("El estudiante: " + this.nombre);
        console.log("codigo: " + this.codigo);
        console.log("tienes las siguientes notas - laboratorio: " + this.laboratorio + (" Parcial: " + this.parcial));
    }
    //metodo 2
    mostrarnotas() {
        console.log("lab: " + this.laboratorio + " Parcial: " + this.parcial);
    }
}
class redes {
    //constructor
    constructor(nombre, laboratorio1, laboratorio2, laboratorio3, parcial1, parcial2, parcial3) {
        this.nombre = nombre;
        this.laboratorio1 = laboratorio1;
        this.laboratorio2 = laboratorio2;
        this.laboratorio3 = laboratorio3;
        this.parcial1 = parcial1;
        this.parcial2 = parcial2;
        this.parcial3 = parcial3;
    }
    //metodo
    mostratnotafinal() {
        let notafinal = (((this.laboratorio1 * 0.6) + (this.parcial1 * 0.40)) / 3) + (((this.laboratorio2 * 0.6) + (this.parcial2 * 0.40)) / 3) + (((this.laboratorio3 * 0.60) + (this.parcial3 * 0.4)) / 3);
        console.log("la notas final es de: " + notafinal);
    }
}
//objeto instanciado a POO
let estudiante1 = new poo('u20251489', 'Jose Brissvey calderon', 20, 10, 10);
estudiante1.mostrarDatos();
estudiante1.mostrarnotas();
//objeto instanciado a Redes
let estudiante2 = new redes('Brissvey Caldeorn', 10, 10, 10, 10, 10, 10);
estudiante2.mostratnotafinal();
//# sourceMappingURL=index.js.map