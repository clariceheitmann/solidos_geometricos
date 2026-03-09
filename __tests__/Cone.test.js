const Cone = require('../models/Cone')

describe('Testes da classe Cone', ()=>{

    test('Teste para calcular area base do cone', ()=>{
        const cone = new Cone(2,2)
        const resultado = 12.566
        expect(cone.calcularAreaBaseCone()).toBeCloseTo(resultado, 2)
    })

    test('Teste para calcular geratriz do cone', ()=>{
        const cone = new Cone(2,2)
        const resultado = 2.828
        expect(cone.calcularGeratrizCone()).toBeCloseTo(resultado, 2)
    })

    test('Teste para calcular area lateral do cone', ()=>{
        const cone = new Cone(2,2)
        const resultado = 17.772 
        expect(cone.calcularAreaLateralCone()).toBeCloseTo(resultado, 2)
    })

    test('Teste para calcular area total do cone', ()=>{
        const cone = new Cone(2,2)
        const resultado = 30.338
        expect(cone.calcularAreaTotalCone()).toBeCloseTo(resultado, 2)
    })

    test('Teste para calcular volume do cone', ()=>{
        const cone = new Cone(2,2)
        const resultado = 8.378
        expect(cone.calcularVolumeCone()).toBeCloseTo(resultado, 2)
    })
})