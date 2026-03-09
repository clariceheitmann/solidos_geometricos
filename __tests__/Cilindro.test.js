const Cilindro = require('../models/Cilindro')

describe('Testes da classe Cilindro', ()=>{
    
    test('Teste para calcular area base do cilindro', ()=>{
        const cilindro = new Cilindro(2,2)
        const resultado = 12.566
        expect(cilindro.calcularAreaBaseCilindro()).toBeCloseTo(resultado, 2)
    })

    test('Teste para calcular area lateral do cilindro', ()=>{
        const cilindro = new Cilindro(2,2)
        const resultado = 25.132
        expect(cilindro.calcularAreaLateralCilindro()).toBeCloseTo(resultado, 2)
    })

    test('Teste para calcular area total do cilindro', ()=>{
        const cilindro = new Cilindro(2,2)
        const resultado = 50.265
        expect(cilindro.calcularAreaTotalCilindro()).toBeCloseTo(resultado, 2)
    })

    test('Teste para calcular volume do cilindro', ()=>{
        const cilindro = new Cilindro(2,2)
        const resultado = 25.133
        expect(cilindro.calcularVolumeCilindro()).toBeCloseTo(resultado, 2)
    })
})