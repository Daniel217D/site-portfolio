import { computed, reactive } from 'vue'
import type { IrisApiResponse, IrisSample } from '~/shared/api/iris'
import { requestIris } from '~/shared/api/iris'
import { useDemoApiConfig } from '~/shared/config/demoApi'
import { mapIrisResponse } from './mapResponse'
import { parseIrisForm } from './validation'
import type { DemoRequestState, IrisForm } from './types'

export type IrisRequestFn = (sample: IrisSample) => Promise<IrisApiResponse>

export interface UseIrisDemoOptions {
  request?: IrisRequestFn
}

function createForm(): IrisForm {
  return {
    sepal_length: '',
    sepal_width: '',
    petal_length: '',
    petal_width: ''
  }
}

export function useIrisDemo(options: UseIrisDemoOptions = {}) {
  const form = reactive<IrisForm>(createForm())
  const state = reactive<DemoRequestState>({
    status: 'idle',
    species: '',
    error: ''
  })

  const request: IrisRequestFn =
    options.request ?? ((sample) => requestIris(useDemoApiConfig(), sample))

  const canSubmit = computed(() => state.status !== 'loading')

  async function submit() {
    if (state.status === 'loading') {
      return
    }

    const parsed = parseIrisForm(form)

    if (!parsed.ok) {
      state.status = 'error'
      state.species = ''
      state.error = parsed.error
      return
    }

    state.status = 'loading'
    state.species = ''
    state.error = ''

    try {
      const response = await request(parsed.sample)
      state.species = mapIrisResponse(response)
      state.status = 'success'
    } catch (error) {
      state.error =
        error instanceof Error && error.message
          ? error.message
          : 'Не удалось выполнить demo-запрос.'
      state.status = 'error'
    }
  }

  return { form, state, canSubmit, submit }
}
