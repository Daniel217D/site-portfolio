import { reactive } from 'vue'
import type { IrisApiResponse, IrisSample } from '~/shared/api/iris'
import { requestIris } from '~/shared/api/iris'
import { useApiConfig } from '~/shared/config/api'
import { IRIS_FIELD_META, defaultDots, dotsToSample, sampleToDots } from './geometry'
import type { IrisField, NormalizedDots } from './geometry'
import { parseSpecies } from './parseSpecies'
import type { DrawState } from './types'

export type IrisRequestFn = (samples: IrisSample[]) => Promise<IrisApiResponse>

export interface UseIrisDrawOptions {
  request?: IrisRequestFn
  debounceMs?: number
}

export function useIrisDraw(options: UseIrisDrawOptions = {}) {
  const dots = reactive<NormalizedDots>(defaultDots())
  const state = reactive<DrawState>({ status: 'idle', species: '', error: '' })

  const request: IrisRequestFn =
    options.request ?? ((samples) => requestIris(useApiConfig(), samples))
  const debounceMs = options.debounceMs ?? 500

  let timer: ReturnType<typeof setTimeout> | null = null

  function setDot(field: IrisField, normalized: number) {
    dots[field] = normalized
  }

  // Fill every dot from a sample (e.g. a species preset) and predict at once.
  function setSample(sample: IrisSample) {
    const next = sampleToDots(sample)
    for (const meta of IRIS_FIELD_META) {
      dots[meta.field] = next[meta.field]
    }
    return predict()
  }

  function cancelPredict() {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  // Called when the user stops dragging: wait a beat, then predict once.
  function schedulePredict() {
    cancelPredict()
    timer = setTimeout(() => {
      timer = null
      void predict()
    }, debounceMs)
  }

  async function predict() {
    cancelPredict()

    if (state.status === 'loading') {
      return
    }

    state.status = 'loading'
    state.error = ''

    try {
      const sample = dotsToSample(dots)
      const response = await request([sample])
      state.species = parseSpecies(response)
      state.status = 'success'
    } catch (error) {
      state.species = ''
      state.error =
        error instanceof Error && error.message
          ? error.message
          : 'Не удалось выполнить demo-запрос.'
      state.status = 'error'
    }
  }

  return { dots, state, setDot, setSample, schedulePredict, cancelPredict, predict }
}
