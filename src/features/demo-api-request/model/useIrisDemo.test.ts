import { describe, expect, it, vi } from 'vitest'

import { useIrisDemo } from './useIrisDemo'
import type { IrisForm } from './types'

const validInput: IrisForm = {
  sepal_length: '5.1',
  sepal_width: '3.5',
  petal_length: '1.4',
  petal_width: '0.2'
}

function fill(form: IrisForm, values: IrisForm) {
  Object.assign(form, values)
}

describe('useIrisDemo', () => {
  it('стартует в состоянии idle', () => {
    const { state } = useIrisDemo({ request: vi.fn() })

    expect(state.status).toBe('idle')
  })

  it('не вызывает API и переходит в error при невалидной форме', async () => {
    const request = vi.fn()
    const { form, submit, state } = useIrisDemo({ request })
    form.petal_width = ''

    await submit()

    expect(request).not.toHaveBeenCalled()
    expect(state.status).toBe('error')
    expect(state.error).toBe('Заполните все четыре признака.')
  })

  it('переходит в success и отдаёт вид при успешном ответе', async () => {
    const request = vi.fn().mockResolvedValue({
      task_id: 'id',
      status: 'done',
      result: ['setosa']
    })
    const { form, submit, state } = useIrisDemo({ request })
    fill(form, validInput)

    await submit()

    expect(request).toHaveBeenCalledWith({
      sepal_length: 5.1,
      sepal_width: 3.5,
      petal_length: 1.4,
      petal_width: 0.2
    })
    expect(state.status).toBe('success')
    expect(state.species).toBe('setosa')
  })

  it('переходит в error при отказе запроса', async () => {
    const request = vi.fn().mockRejectedValue(new Error('Сеть недоступна'))
    const { form, submit, state } = useIrisDemo({ request })
    fill(form, validInput)

    await submit()

    expect(state.status).toBe('error')
    expect(state.error).toBe('Сеть недоступна')
  })
})
