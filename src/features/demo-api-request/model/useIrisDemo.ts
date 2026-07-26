import { computed, reactive } from 'vue'
import type { IrisApiResponse, IrisSample } from '~/shared/api/iris'
import { requestIris } from '~/shared/api/iris'
import { useApiConfig } from '~/shared/config/api'
import { mapIrisResponse } from './mapResponse'
import { parseIrisRows } from './validation'
import type { DemoRequestState, IrisRow } from './types'

export type IrisRequestFn = (samples: IrisSample[]) => Promise<IrisApiResponse>

export interface UseIrisDemoOptions {
  request?: IrisRequestFn
}

export function createRow(overrides: Partial<IrisRow> = {}): IrisRow {
  return {
    sepal_length: '',
    sepal_width: '',
    petal_length: '',
    petal_width: '',
    ...overrides
  }
}

function createDefaultRows(): IrisRow[] {
  return [
    createRow({ sepal_length: '5.1', sepal_width: '3.5', petal_length: '1.4', petal_width: '0.2' })
  ]
}

export function useIrisDemo(options: UseIrisDemoOptions = {}) {
  const rows = reactive<IrisRow[]>(createDefaultRows())
  const state = reactive<DemoRequestState>({
    status: 'idle',
    error: '',
    results: []
  })

  const request: IrisRequestFn =
    options.request ?? ((samples) => requestIris(useApiConfig(), samples))

  const canSubmit = computed(() => state.status !== 'loading' && rows.length > 0)

  function resetOutput() {
    state.status = 'idle'
    state.error = ''
    state.results = []
  }

  function addRow() {
    rows.push(createRow())
    resetOutput()
  }

  function removeRow(index: number) {
    if (rows.length <= 1) {
      return
    }

    rows.splice(index, 1)
    resetOutput()
  }

  async function submit() {
    if (state.status === 'loading') {
      return
    }

    const parsed = parseIrisRows(rows)

    if (!parsed.ok) {
      state.status = 'error'
      state.results = []
      state.error = parsed.error
      return
    }

    state.status = 'loading'
    state.results = []
    state.error = ''

    try {
      const response = await request(parsed.samples)
      state.results = mapIrisResponse(response, parsed.samples.length)
      state.status = 'success'
    } catch (error) {
      state.error =
        error instanceof Error && error.message
          ? error.message
          : 'Не удалось выполнить demo-запрос.'
      state.status = 'error'
    }
  }

  return { rows, state, canSubmit, addRow, removeRow, submit }
}
