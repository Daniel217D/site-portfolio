import { describe, expect, it } from 'vitest'

import { mapIrisResponse } from './mapResponse'

describe('mapIrisResponse', () => {
  it('возвращает первый предсказанный класс при status done', () => {
    expect(
      mapIrisResponse({ task_id: 'id', status: 'done', result: ['setosa', 'virginica'] })
    ).toBe('setosa')
  })

  it('бросает ошибку при status error', () => {
    expect(() =>
      mapIrisResponse({ task_id: 'id', status: 'error', result: [] })
    ).toThrow('Модель вернула ошибку')
  })

  it('бросает ошибку при пустом результате', () => {
    expect(() =>
      mapIrisResponse({ task_id: 'id', status: 'done', result: [] })
    ).toThrow('пустой результат')
  })
})
