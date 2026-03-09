class Cubo{

    constructor(lado){
        this.lado = lado
    }

    calcularAreaBaseCubo(){
        return this.lado ** 2
    }

    calcularAreaLateralCubo(){
        return 4 * (this.lado ** 2)
    }

    calcularAreaTotalCubo(){
        return 6 * (this.lado ** 2)
    }

    calcularVolumeCubo(){
        return this.lado ** 3
    }
}

module.exports = Cubo