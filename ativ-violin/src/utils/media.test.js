import { describe, it, expect } from 'vitest'
import { media } from './media'

describe('media', () => {
  it('devolve 8 para [7, 8, 9]', () => {
    expect(media([7, 8, 9])).toBe(8)
  })

  it('devolve o próprio valor para um único elemento', () => {
    expect(media([10])).toBe(10)
  })

  it('lança erro para lista vazia (decisão: não devolver 0)', () => {
    expect(() => media([])).toThrow('Lista vazia')
  })
})
