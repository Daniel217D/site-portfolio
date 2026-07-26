export interface IrisRow {
  sepal_length: string
  sepal_width: string
  petal_length: string
  petal_width: string
}

export interface DemoRequestState {
  status: 'idle' | 'loading' | 'success' | 'error'
  error: string
  results: string[]
}
