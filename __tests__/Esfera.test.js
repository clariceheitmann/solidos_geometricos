const Esfera = require('../models/Esfera')

describe('Testes da classe Esfera', ()=>{

    test('Teste para calcular area total da esfera', ()=>{
        const esfera = new Esfera(2)
        const resultado = 50.265
        expect(esfera.calcularAreaTotalEsfera()).toBeCloseTo(resultado, 2)
    })

    test('Teste para calcular volume da esfera', ()=>{
        const esfera = new Esfera(2)
        const resultado = 33.510
        expect(esfera.calcularVolumeEsfera()).toBeCloseTo(resultado, 2)
    })
})