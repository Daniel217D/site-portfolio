import type { IrisSample } from '~/shared/api/iris'
import type { IrisForm } from './types'

export const IRIS_FIELDS = [
  'sepal_length',
  'sepal_width',
  'petal_length',
  'petal_width'
] as const

export type ParseResult =
  | { ok: true, sample: IrisSample }
  | { ok: false, error: string }

export function parseIrisForm(form: IrisForm): ParseResult {
  const sample = {} as IrisSample

  for (const field of IRIS_FIELDS) {
    const raw = form[field].trim()

    if (raw === '') {
      return { ok: false, error: 'Заполните все четыре признака.' }
    }

    const value = Number(raw)

    if (!Number.isFinite(value)) {
      return { ok: false, error: 'Все признаки должны быть числами.' }
    }

    if (value < 0) {
      return { ok: false, error: 'Признаки не могут быть отрицательными.' }
    }

    sample[field] = value
  }

  return { ok: true, sample }
}
