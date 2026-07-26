import { describe, expect, it } from 'vitest'

import { clamp01, defaultDots, dotsToSample, fieldFor, sampleToDots, spanToNorm } from './geometry'

describe('clamp01', () => {
  it('ограничивает значение диапазоном [0, 1]', () => {
    expect(clamp01(-0.5)).toBe(0)
    expect(clamp01(1.5)).toBe(1)
    expect(clamp01(0.3)).toBe(0.3)
  })
})

describe('fieldFor', () => {
  it('возвращает поле по части цветка и измерению', () => {
    expect(fieldFor('petal', 'length')).toBe('petal_length')
    expect(fieldFor('sepal', 'width')).toBe('sepal_width')
  })
})

describe('dotsToSample / sampleToDots', () => {
  it('переводит нормализованные точки в признаки по диапазонам полей', () => {
    const sample = dotsToSample({
      sepal_length: 0,
      sepal_width: 1,
      petal_length: 0,
      petal_width: 1
    })

    expect(sample).toEqual({
      sepal_length: 4.3,
      sepal_width: 4.4,
      petal_length: 1.0,
      petal_width: 2.5
    })
  })

  it('является обратным преобразованием для дефолтного образца', () => {
    const restored = dotsToSample(defaultDots())

    expect(restored).toEqual({
      sepal_length: 5.1,
      sepal_width: 3.5,
      petal_length: 1.4,
      petal_width: 0.2
    })
  })

  it('обрезает значения вне диапазона в [0, 1]', () => {
    const dots = sampleToDots({
      sepal_length: 100,
      sepal_width: -100,
      petal_length: 3,
      petal_width: 1
    })

    expect(dots.sepal_length).toBe(1)
    expect(dots.sepal_width).toBe(0)
  })
})

describe('spanToNorm', () => {
  it('нормализует длину диагонали по пиксельным границам', () => {
    expect(spanToNorm(12, 12, 72)).toBe(0)
    expect(spanToNorm(42, 12, 72)).toBe(0.5)
    expect(spanToNorm(72, 12, 72)).toBe(1)
  })

  it('обрезает значения за пределами границ', () => {
    expect(spanToNorm(0, 12, 72)).toBe(0)
    expect(spanToNorm(200, 12, 72)).toBe(1)
  })
})
