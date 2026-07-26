import type { IrisSample } from '~/shared/api/iris'

export type IrisField = 'sepal_length' | 'sepal_width' | 'petal_length' | 'petal_width'
export type IrisPart = 'petal' | 'sepal'
export type IrisDim = 'length' | 'width'

// The canvas draws two rhombuses (petal on top, sepal below). Each feature is a
// half-diagonal of its rhombus: `dim: 'length'` is the vertical diagonal,
// `dim: 'width'` the horizontal one.
export interface FieldMeta {
  field: IrisField
  label: string
  short: string
  part: IrisPart
  dim: IrisDim
  min: number
  max: number
}

// Ranges follow the realistic spread of the Iris dataset.
export const IRIS_FIELD_META: readonly FieldMeta[] = [
  { field: 'sepal_length', label: 'Длина чашелистика', short: 'длина', part: 'sepal', dim: 'length', min: 4.3, max: 7.9 },
  { field: 'sepal_width', label: 'Ширина чашелистика', short: 'ширина', part: 'sepal', dim: 'width', min: 2.0, max: 4.4 },
  { field: 'petal_length', label: 'Длина лепестка', short: 'длина', part: 'petal', dim: 'length', min: 1.0, max: 6.9 },
  { field: 'petal_width', label: 'Ширина лепестка', short: 'ширина', part: 'petal', dim: 'width', min: 0.1, max: 2.5 }
] as const

// Normalized half-diagonal of each dot, in [0, 1]. This is the
// resolution-independent source of truth; the widget maps it to pixels, and
// geometry maps it to feature values.
export type NormalizedDots = Record<IrisField, number>

export function clamp01(value: number): number {
  if (value < 0) return 0
  if (value > 1) return 1
  return value
}

function round1(value: number): number {
  return Math.round(value * 10) / 10
}

export function fieldFor(part: IrisPart, dim: IrisDim): IrisField {
  const meta = IRIS_FIELD_META.find((item) => item.part === part && item.dim === dim)
  if (!meta) throw new Error(`No Iris field for ${part} ${dim}`)
  return meta.field
}

export function dotsToSample(dots: NormalizedDots): IrisSample {
  const sample = {} as IrisSample

  for (const meta of IRIS_FIELD_META) {
    const normalized = clamp01(dots[meta.field])
    sample[meta.field] = round1(meta.min + normalized * (meta.max - meta.min))
  }

  return sample
}

export function sampleToDots(sample: IrisSample): NormalizedDots {
  const dots = {} as NormalizedDots

  for (const meta of IRIS_FIELD_META) {
    dots[meta.field] = clamp01((sample[meta.field] - meta.min) / (meta.max - meta.min))
  }

  return dots
}

export function defaultDots(): NormalizedDots {
  return sampleToDots({ sepal_length: 5.1, sepal_width: 3.5, petal_length: 1.4, petal_width: 0.2 })
}

// Maps a dragged half-diagonal span (in px) back to a normalized [0, 1] value.
export function spanToNorm(span: number, min: number, max: number): number {
  return clamp01((span - min) / (max - min))
}
