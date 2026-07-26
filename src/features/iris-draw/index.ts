export { useIrisDraw } from './model/useIrisDraw'
export type { IrisRequestFn, UseIrisDrawOptions } from './model/useIrisDraw'
export {
  IRIS_FIELD_META,
  clamp01,
  defaultDots,
  dotsToSample,
  fieldFor,
  sampleToDots,
  spanToNorm
} from './model/geometry'
export type { FieldMeta, IrisDim, IrisField, IrisPart, NormalizedDots } from './model/geometry'
export { speciesVisual } from './model/species'
export type { IrisSpecies, SpeciesVisual } from './model/species'
export { IRIS_PRESETS } from './model/presets'
export type { IrisPreset } from './model/presets'
export { parseSpecies } from './model/parseSpecies'
export type { DrawState } from './model/types'
