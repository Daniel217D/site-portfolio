import { describe, expect, it } from 'vitest'

import { parseSpecies } from './parseSpecies'

describe('parseSpecies', () => {
  it('возвращает первый предсказанный вид при status done', () => {
    expect(parseSpecies({ task_id: 'id', status: 'done', result: ['virginica'] })).toBe('virginica')
  })

  it('бросает ошибку при status error', () => {
    expect(() => parseSpecies({ task_id: 'id', status: 'error', result: [] })).toThrow(
      'Модель вернула ошибку'
    )
  })

  it('бросает ошибку при пустом результате', () => {
    expect(() => parseSpecies({ task_id: 'id', status: 'done', result: [] })).toThrow(
      'пустой результат'
    )
  })
})
