class Cone{

    constructor(raio, altura){
        this.raio = raio
        this.altura = altura
    }

    calcularAreaBaseCone(){
        return Math.PI * this.raio ** 2
    }

    calcularGeratrizCone(){
        return Math.sqrt (this.altura ** 2 + this.raio ** 2)
    }

    calcularAreaLateralCone(){
        return Math.PI * this.raio * this.calcularGeratrizCone()
    }

    calcularAreaTotalCone(){
        return Math.PI * this.raio * (this.calcularGeratrizCone() + this.raio)
    }
    
    calcularVolumeCone(){
        return (1/3) * this.calcularAreaBaseCone() * this.altura
    } 
}

module.exports = Cone

