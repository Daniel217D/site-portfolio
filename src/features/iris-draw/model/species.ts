export type IrisSpecies = 'setosa' | 'versicolor' | 'virginica'

// Visual descriptor used to render the predicted iris on the output canvas.
// `petalLength` / `petalWidth` are relative scale factors (0..1) so the drawn
// flower grows setosa < versicolor < virginica, matching real petal spread.
export interface SpeciesVisual {
  species: IrisSpecies
  label: string
  petalLength: number
  petalWidth: number
  color: string
  coreColor: string
}

const VISUALS: Record<IrisSpecies, SpeciesVisual> = {
  setosa: {
    species: 'setosa',
    label: 'Setosa (Ирис щетинистый)',
    petalLength: 0.52,
    petalWidth: 0.5,
    color: '#5b6bd6',
    coreColor: '#f4d03f'
  },
  versicolor: {
    species: 'versicolor',
    label: 'Versicolor (Ирис разноцветный)',
    petalLength: 0.74,
    petalWidth: 0.62,
    color: '#7d3fb5',
    coreColor: '#f0b429'
  },
  virginica: {
    species: 'virginica',
    label: 'Virginica (Ирис виргинский)',
    petalLength: 0.95,
    petalWidth: 0.72,
    color: '#512680',
    coreColor: '#e08a1e'
  }
}

export function speciesVisual(label: string): SpeciesVisual | null {
  const key = label.trim().toLowerCase()
  return (VISUALS as Record<string, SpeciesVisual>)[key] ?? null
}
