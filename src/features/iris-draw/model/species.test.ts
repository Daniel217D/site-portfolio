import { describe, expect, it } from 'vitest'

import { speciesVisual } from './species'

describe('speciesVisual', () => {
  it('возвращает визуальный дескриптор для известного вида без учёта регистра', () => {
    const visual = speciesVisual('  Setosa ')
    expect(visual?.species).toBe('setosa')
    expect(visual?.label).toContain('Setosa')
  })

  it('масштаб лепестков растёт от setosa к virginica', () => {
    const setosa = speciesVisual('setosa')!
    const virginica = speciesVisual('virginica')!
    expect(virginica.petalLength).toBeGreaterThan(setosa.petalLength)
  })

  it('возвращает null для неизвестного вида', () => {
    expect(speciesVisual('unknown')).toBeNull()
  })
})
