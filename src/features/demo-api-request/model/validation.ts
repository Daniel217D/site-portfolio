import type { IrisSample } from '~/shared/api/iris'
import type { IrisRow } from './types'

export const IRIS_FIELDS = [
  'sepal_length',
  'sepal_width',
  'petal_length',
  'petal_width'
] as const

export type ParseRowResult =
  | { ok: true, sample: IrisSample }
  | { ok: false, error: string }

export type ParseRowsResult =
  | { ok: true, samples: IrisSample[] }
  | { ok: false, error: string }

export function parseIrisRow(row: IrisRow): ParseRowResult {
  const sample = {} as IrisSample

  for (const field of IRIS_FIELDS) {
    const rawValue = row[field]
    const raw = typeof rawValue === 'string' ? rawValue.trim() : rawValue

    if (raw === '') {
      return { ok: false, error: 'Заполните все четыре признака в каждой строке.' }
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

export function parseIrisRows(rows: IrisRow[]): ParseRowsResult {
  if (rows.length === 0) {
    return { ok: false, error: 'Добавьте хотя бы одну строку.' }
  }

  const samples: IrisSample[] = []

  for (const row of rows) {
    const parsed = parseIrisRow(row)

    if (!parsed.ok) {
      return { ok: false, error: parsed.error }
    }

    samples.push(parsed.sample)
  }

  return { ok: true, samples }
}
