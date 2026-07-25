import { describe, expect, it } from 'vitest'

import { parseIrisForm } from './validation'
import type { IrisForm } from './types'

function makeForm(overrides: Partial<IrisForm> = {}): IrisForm {
  return {
    sepal_length: '5.1',
    sepal_width: '3.5',
    petal_length: '1.4',
    petal_width: '0.2',
    ...overrides
  }
}

describe('parseIrisForm', () => {
  it('парсит корректную форму в числовой образец', () => {
    const result = parseIrisForm(makeForm())

    expect(result).toEqual({
      ok: true,
      sample: {
        sepal_length: 5.1,
        sepal_width: 3.5,
        petal_length: 1.4,
        petal_width: 0.2
      }
    })
  })

  it('возвращает ошибку, если поле пустое', () => {
    const result = parseIrisForm(makeForm({ petal_width: '  ' }))

    expect(result).toEqual({ ok: false, error: 'Заполните все четыре признака.' })
  })

  it('возвращает ошибку для нечислового значения', () => {
    const result = parseIrisForm(makeForm({ sepal_length: 'abc' }))

    expect(result).toEqual({ ok: false, error: 'Все признаки должны быть числами.' })
  })

  it('возвращает ошибку для отрицательного значения', () => {
    const result = parseIrisForm(makeForm({ sepal_width: '-1' }))

    expect(result).toEqual({ ok: false, error: 'Признаки не могут быть отрицательными.' })
  })
})
