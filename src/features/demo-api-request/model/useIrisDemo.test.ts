import { describe, expect, it, vi } from 'vitest'

import { useIrisDemo } from './useIrisDemo'
import type { IrisRow } from './types'

const secondRow: IrisRow = {
  sepal_length: '6.3',
  sepal_width: '3.3',
  petal_length: '6.0',
  petal_width: '2.5'
}

describe('useIrisDemo', () => {
  it('стартует с одной предзаполненной строкой в состоянии idle', () => {
    const { rows, state } = useIrisDemo({ request: vi.fn() })

    expect(state.status).toBe('idle')
    expect(rows).toHaveLength(1)
    expect(rows[0].sepal_length).toBe('5.1')
  })

  it('addRow и removeRow меняют число строк и сбрасывают вывод', () => {
    const { rows, addRow, removeRow, state } = useIrisDemo({ request: vi.fn() })

    addRow()
    expect(rows).toHaveLength(2)

    removeRow(1)
    expect(rows).toHaveLength(1)

    removeRow(0)
    expect(rows).toHaveLength(1)
    expect(state.status).toBe('idle')
  })

  it('не вызывает API и переходит в error при невалидной строке', async () => {
    const request = vi.fn()
    const { rows, submit, state } = useIrisDemo({ request })
    rows[0].petal_width = ''

    await submit()

    expect(request).not.toHaveBeenCalled()
    expect(state.status).toBe('error')
    expect(state.error).toBe('Заполните все четыре признака в каждой строке.')
  })

  it('отправляет все строки и раскладывает результаты по индексам', async () => {
    const request = vi.fn().mockResolvedValue({
      task_id: 'id',
      status: 'done',
      result: ['setosa', 'virginica']
    })
    const { rows, addRow, submit, state } = useIrisDemo({ request })
    addRow()
    Object.assign(rows[1], secondRow)

    await submit()

    expect(request).toHaveBeenCalledWith([
      { sepal_length: 5.1, sepal_width: 3.5, petal_length: 1.4, petal_width: 0.2 },
      { sepal_length: 6.3, sepal_width: 3.3, petal_length: 6.0, petal_width: 2.5 }
    ])
    expect(state.status).toBe('success')
    expect(state.results).toEqual(['setosa', 'virginica'])
  })

  it('переходит в error при отказе запроса', async () => {
    const request = vi.fn().mockRejectedValue(new Error('Сеть недоступна'))
    const { submit, state } = useIrisDemo({ request })

    await submit()

    expect(state.status).toBe('error')
    expect(state.error).toBe('Сеть недоступна')
  })
})
