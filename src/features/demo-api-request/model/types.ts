// Values are strings from the initial defaults, but `<input type="number">`
// binds them back as numbers, so a row field can be either.
export interface IrisRow {
  sepal_length: string | number
  sepal_width: string | number
  petal_length: string | number
  petal_width: string | number
}

export interface DemoRequestState {
  status: 'idle' | 'loading' | 'success' | 'error'
  error: string
  results: string[]
}
