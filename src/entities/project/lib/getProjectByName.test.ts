import { describe, expect, it } from 'vitest'

import { getProjectByName } from './getProjectByName'

describe('getProjectByName', () => {
  it('возвращает проект по project_name', () => {
    expect(getProjectByName('iris')?.title).toBe('Классификация ирисов')
  })

  it('возвращает undefined для неизвестного project_name', () => {
    expect(getProjectByName('unknown-project')).toBeUndefined()
  })
})
