class Cilindro{
    constructor(raio, altura){
        this.raio = raio
        this.altura = altura
    }

    calcularAreaBaseCilindro(){
        return Math.PI * this.raio * this.raio
    }

    calcularAreaLateralCilindro(){
        return 2 * Math.PI * this.raio * this.altura
    }

    calcularAreaTotalCilindro(){
        return 2 * this.calcularAreaBaseCilindro() + this.calcularAreaLateralCilindro()
    }

    calcularVolumeCilindro(){
        return this.calcularAreaBaseCilindro() * this.altura
    }
}

module.exports = Cilindro