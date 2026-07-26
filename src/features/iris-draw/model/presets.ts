import type { IrisSample } from '~/shared/api/iris'
import type { IrisSpecies } from './species'

export interface IrisPreset {
  species: IrisSpecies
  label: string
  sample: IrisSample
}

// Typical (median) measurements per species, read from the Iris dataset
// boxplots. Selecting a preset fills the canvas with that species' values.
export const IRIS_PRESETS: readonly IrisPreset[] = [
  {
    species: 'setosa',
    label: 'Setosa',
    sample: { sepal_length: 5.0, sepal_width: 3.4, petal_length: 1.5, petal_width: 0.2 }
  },
  {
    species: 'versicolor',
    label: 'Versicolor',
    sample: { sepal_length: 5.9, sepal_width: 2.8, petal_length: 4.3, petal_width: 1.3 }
  },
  {
    species: 'virginica',
    label: 'Virginica',
    sample: { sepal_length: 6.5, sepal_width: 3.0, petal_length: 5.5, petal_width: 2.0 }
  }
] as const
