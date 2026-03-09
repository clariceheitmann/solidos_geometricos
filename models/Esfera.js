class Esfera{

    constructor(raio){
        this.raio = raio
    }

    calcularAreaTotalEsfera(){
        return 4 * Math.PI * this.raio ** 2
    }

    calcularVolumeEsfera(){
        return (4/3) * Math.PI * this.raio ** 3
    }
}

module.exports = Esfera