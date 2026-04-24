"use strict";
// 2. Implémentation de la classe Voiture
class Voiture {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}
// 3. Création d'une instance de la classe Voiture
const maVoiture = new Voiture("Toyota", "Corolla", 2022);
// 4. Appel de la méthode start
maVoiture.start();
// Affichage des propriétés pour vérification
console.log(`Marque  : ${maVoiture.make}`);
console.log(`Modèle  : ${maVoiture.model}`);
console.log(`Année   : ${maVoiture.year}`);
