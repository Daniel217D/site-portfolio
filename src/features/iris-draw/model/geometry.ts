import type { IrisSample } from '~/shared/api/iris'

export type IrisField = 'sepal_length' | 'sepal_width' | 'petal_length' | 'petal_width'

// Each feature is a draggable dot pinned to its own axis radiating from the
// canvas centre. `angle` is a canvas-space angle (0 = right, PI/2 = down).
export interface FieldMeta {
  field: IrisField
  label: string
  // Compact label drawn on the canvas, where the full one would be clipped.
  short: string
  min: number
  max: number
  angle: number
}

// Ranges follow the realistic spread of the Iris dataset; angles place the four
// dots at top / right / bottom / left so the connecting shape reads as a flower.
export const IRIS_FIELD_META: readonly FieldMeta[] = [
  { field: 'sepal_length', label: 'Длина чашелистика', short: 'чаш. длина', min: 4.3, max: 7.9, angle: -Math.PI / 2 },
  { field: 'sepal_width', label: 'Ширина чашелистика', short: 'чаш. ширина', min: 2.0, max: 4.4, angle: 0 },
  { field: 'petal_length', label: 'Длина лепестка', short: 'леп. длина', min: 1.0, max: 6.9, angle: Math.PI / 2 },
  { field: 'petal_width', label: 'Ширина лепестка', short: 'леп. ширина', min: 0.1, max: 2.5, angle: Math.PI }
] as const

// Normalized radius of each dot, in [0, 1]. This is the resolution-independent
// source of truth; the widget maps it to pixels, geometry maps it to features.
export type NormalizedDots = Record<IrisField, number>

export function clamp01(value: number): number {
  if (value < 0) return 0
  if (value > 1) return 1
  return value
}

function round1(value: number): number {
  return Math.round(value * 10) / 10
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

// Projects a pointer offset (from the centre) onto a dot's fixed axis and returns
// the resulting normalized radius, so dragging feels constrained to the axis.
export function pointerToNorm(dx: number, dy: number, angle: number, maxRadius: number): number {
  const projection = dx * Math.cos(angle) + dy * Math.sin(angle)
  return clamp01(projection / maxRadius)
}
