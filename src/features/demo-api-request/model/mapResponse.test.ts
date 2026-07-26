import { describe, expect, it } from 'vitest'

import { mapIrisResponse } from './mapResponse'

describe('mapIrisResponse', () => {
  it('возвращает предсказанные классы при status done', () => {
    expect(
      mapIrisResponse({ task_id: 'id', status: 'done', result: ['setosa', 'virginica'] }, 2)
    ).toEqual(['setosa', 'virginica'])
  })

  it('бросает ошибку при status error', () => {
    expect(() =>
      mapIrisResponse({ task_id: 'id', status: 'error', result: [] }, 1)
    ).toThrow('Модель вернула ошибку')
  })

  it('бросает ошибку при несовпадении числа результатов', () => {
    expect(() =>
      mapIrisResponse({ task_id: 'id', status: 'done', result: ['setosa'] }, 2)
    ).toThrow('неполный результат')
  })
})
