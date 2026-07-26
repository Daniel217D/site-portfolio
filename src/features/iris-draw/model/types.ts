export interface DrawState {
  status: 'idle' | 'loading' | 'success' | 'error'
  species: string
  error: string
}
