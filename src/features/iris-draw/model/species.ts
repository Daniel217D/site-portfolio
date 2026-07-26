export type IrisSpecies = 'setosa' | 'versicolor' | 'virginica'

// Visual descriptor used to render the predicted flower on the output canvas.
// Petal size grows setosa < versicolor < virginica, matching real petal spread.
export interface SpeciesVisual {
  species: IrisSpecies
  label: string
  petalCount: number
  petalLength: number
  petalWidth: number
  color: string
  coreColor: string
}

const VISUALS: Record<IrisSpecies, SpeciesVisual> = {
  setosa: {
    species: 'setosa',
    label: 'Setosa (Ирис щетинистый)',
    petalCount: 6,
    petalLength: 0.46,
    petalWidth: 0.26,
    color: '#6a5acd',
    coreColor: '#f4d03f'
  },
  versicolor: {
    species: 'versicolor',
    label: 'Versicolor (Ирис разноцветный)',
    petalCount: 6,
    petalLength: 0.7,
    petalWidth: 0.34,
    color: '#8e44ad',
    coreColor: '#f39c12'
  },
  virginica: {
    species: 'virginica',
    label: 'Virginica (Ирис виргинский)',
    petalCount: 6,
    petalLength: 0.92,
    petalWidth: 0.42,
    color: '#5b2c6f',
    coreColor: '#e67e22'
  }
}

export function speciesVisual(label: string): SpeciesVisual | null {
  const key = label.trim().toLowerCase()
  return (VISUALS as Record<string, SpeciesVisual>)[key] ?? null
}
