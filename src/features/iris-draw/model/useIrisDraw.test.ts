import { describe, expect, it, vi } from 'vitest'

import { useIrisDraw } from './useIrisDraw'

describe('useIrisDraw', () => {
  it('стартует с предзаполненными точками в состоянии idle', () => {
    const { dots, state } = useIrisDraw({ request: vi.fn() })

    expect(state.status).toBe('idle')
    expect(dots.sepal_length).toBeGreaterThan(0)
  })

  it('отправляет один образец и раскладывает предсказанный вид', async () => {
    const request = vi.fn().mockResolvedValue({
      task_id: 'id',
      status: 'done',
      result: ['versicolor']
    })
    const { predict, state } = useIrisDraw({ request })

    await predict()

    expect(request).toHaveBeenCalledTimes(1)
    expect(request.mock.calls[0][0]).toHaveLength(1)
    expect(state.status).toBe('success')
    expect(state.species).toBe('versicolor')
  })

  it('setSample заполняет точки пресетом и сразу предсказывает', async () => {
    const request = vi.fn().mockResolvedValue({ task_id: 'id', status: 'done', result: ['virginica'] })
    const { setSample, state } = useIrisDraw({ request })

    await setSample({ sepal_length: 6.5, sepal_width: 3.0, petal_length: 5.5, petal_width: 2.0 })

    expect(request).toHaveBeenCalledTimes(1)
    expect(request.mock.calls[0][0][0]).toEqual({
      sepal_length: 6.5,
      sepal_width: 3.0,
      petal_length: 5.5,
      petal_width: 2.0
    })
    expect(state.species).toBe('virginica')
  })

  it('переходит в error при отказе запроса', async () => {
    const request = vi.fn().mockRejectedValue(new Error('Сеть недоступна'))
    const { predict, state } = useIrisDraw({ request })

    await predict()

    expect(state.status).toBe('error')
    expect(state.species).toBe('')
    expect(state.error).toBe('Сеть недоступна')
  })

  it('schedulePredict запускает один запрос после паузы (debounce)', async () => {
    vi.useFakeTimers()
    const request = vi.fn().mockResolvedValue({ task_id: 'id', status: 'done', result: ['setosa'] })
    const { schedulePredict } = useIrisDraw({ request, debounceMs: 300 })

    schedulePredict()
    schedulePredict()
    expect(request).not.toHaveBeenCalled()

    await vi.advanceTimersByTimeAsync(300)
    expect(request).toHaveBeenCalledTimes(1)
    vi.useRealTimers()
  })

  it('cancelPredict отменяет отложенный запрос', async () => {
    vi.useFakeTimers()
    const request = vi.fn().mockResolvedValue({ task_id: 'id', status: 'done', result: ['setosa'] })
    const { schedulePredict, cancelPredict } = useIrisDraw({ request, debounceMs: 300 })

    schedulePredict()
    cancelPredict()

    await vi.advanceTimersByTimeAsync(300)
    expect(request).not.toHaveBeenCalled()
    vi.useRealTimers()
  })
})
