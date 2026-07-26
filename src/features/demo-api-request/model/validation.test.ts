import { describe, expect, it } from 'vitest'

import { parseIrisRow, parseIrisRows } from './validation'
import type { IrisRow } from './types'

function makeRow(overrides: Partial<IrisRow> = {}): IrisRow {
  return {
    sepal_length: '5.1',
    sepal_width: '3.5',
    petal_length: '1.4',
    petal_width: '0.2',
    ...overrides
  }
}

describe('parseIrisRow', () => {
  it('парсит корректную строку в числовой образец', () => {
    expect(parseIrisRow(makeRow())).toEqual({
      ok: true,
      sample: { sepal_length: 5.1, sepal_width: 3.5, petal_length: 1.4, petal_width: 0.2 }
    })
  })

  it('парсит числовые значения из number-инпутов', () => {
    expect(
      parseIrisRow({ sepal_length: 6.3, sepal_width: 3.3, petal_length: 6, petal_width: 2.5 })
    ).toEqual({
      ok: true,
      sample: { sepal_length: 6.3, sepal_width: 3.3, petal_length: 6, petal_width: 2.5 }
    })
  })

  it('возвращает ошибку, если поле пустое', () => {
    expect(parseIrisRow(makeRow({ petal_width: '  ' }))).toEqual({
      ok: false,
      error: 'Заполните все четыре признака в каждой строке.'
    })
  })

  it('возвращает ошибку для нечислового значения', () => {
    expect(parseIrisRow(makeRow({ sepal_length: 'abc' }))).toEqual({
      ok: false,
      error: 'Все признаки должны быть числами.'
    })
  })

  it('возвращает ошибку для отрицательного значения', () => {
    expect(parseIrisRow(makeRow({ sepal_width: '-1' }))).toEqual({
      ok: false,
      error: 'Признаки не могут быть отрицательными.'
    })
  })
})

describe('parseIrisRows', () => {
  it('парсит несколько корректных строк в массив образцов', () => {
    const result = parseIrisRows([
      makeRow(),
      makeRow({ sepal_length: '6.3', petal_length: '6.0', petal_width: '2.5' })
    ])

    expect(result).toEqual({
      ok: true,
      samples: [
        { sepal_length: 5.1, sepal_width: 3.5, petal_length: 1.4, petal_width: 0.2 },
        { sepal_length: 6.3, sepal_width: 3.5, petal_length: 6.0, petal_width: 2.5 }
      ]
    })
  })

  it('возвращает ошибку, если хотя бы одна строка невалидна', () => {
    const result = parseIrisRows([makeRow(), makeRow({ petal_length: '' })])

    expect(result).toEqual({
      ok: false,
      error: 'Заполните все четыре признака в каждой строке.'
    })
  })

  it('возвращает ошибку для пустого списка строк', () => {
    expect(parseIrisRows([])).toEqual({
      ok: false,
      error: 'Добавьте хотя бы одну строку.'
    })
  })
})
