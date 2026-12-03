import { describe, it, expect } from 'vitest'
import { filtrarMaiores18 } from './filtrar-maiores-18'

describe('filtrarMaiores18', () => {
  const ana = { name: 'Ana', age: 22 }
  const beto = { name: 'Beto', age: 17 }
  const carla = { name: 'Carla', age: 30 }

  it('mantém Ana e Carla e remove Beto', () => {
    expect(filtrarMaiores18([ana, beto, carla])).toEqual([ana, carla])
  })

  it('considera age === 18 como maior de idade', () => {
    const dezoito = { name: 'Davi', age: 18 }
    expect(filtrarMaiores18([dezoito])).toEqual([dezoito])
  })

  it('devolve lista vazia quando ninguém é maior', () => {
    expect(filtrarMaiores18([beto])).toEqual([])
  })
})
