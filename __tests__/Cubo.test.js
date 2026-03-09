const Cubo = require('../models/Cubo')

describe('Testes da classe Cubo', ()=>{

    test('Teste para calcular a area base do cubo', ()=>{
            const cubo = new Cubo(2)
            const resultado = 4.
            expect(cubo.calcularAreaBaseCubo()).toBeCloseTo(resultado, 2)
    })

    test('Teste para calcular a area lateral do cubo', ()=>{
            const cubo = new Cubo(2)
            const resultado = 16
            expect(cubo.calcularAreaLateralCubo()).toBeCloseTo(resultado, 2)
    })

    test('Teste para calcular a area total do cubo', ()=>{
            const cubo = new Cubo(2)
            const resultado = 24
            expect(cubo.calcularAreaTotalCubo()).toBeCloseTo(resultado, 2)
    })

    test('Teste para calcular volume do cubo', ()=>{
            const cubo = new Cubo(2)
            const resultado = 8
            expect(cubo.calcularVolumeCubo()).toBeCloseTo(resultado, 2)
    })
})