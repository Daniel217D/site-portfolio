import { describe, expect, it } from 'vitest'

import {
  IRIS_FIELD_META,
  clamp01,
  defaultDots,
  dotsToSample,
  pointerToNorm,
  sampleToDots
} from './geometry'

describe('clamp01', () => {
  it('ограничивает значение диапазоном [0, 1]', () => {
    expect(clamp01(-0.5)).toBe(0)
    expect(clamp01(1.5)).toBe(1)
    expect(clamp01(0.3)).toBe(0.3)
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

describe('pointerToNorm', () => {
  it('проецирует смещение на ось поля и нормализует по радиусу', () => {
    const rightAxis = IRIS_FIELD_META.find((meta) => meta.field === 'sepal_width')!
    // Ось смотрит вправо (angle = 0): смещение по x на половину радиуса → 0.5.
    expect(pointerToNorm(60, 0, rightAxis.angle, 120)).toBe(0.5)
  })

  it('обрезает проекцию за пределами радиуса', () => {
    expect(pointerToNorm(240, 0, 0, 120)).toBe(1)
    expect(pointerToNorm(-240, 0, 0, 120)).toBe(0)
  })
})
