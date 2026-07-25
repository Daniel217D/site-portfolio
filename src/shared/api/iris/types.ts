export interface IrisSample {
  sepal_length: number
  sepal_width: number
  petal_length: number
  petal_width: number
}

export interface IrisApiRequest {
  sepal_length: number[]
  sepal_width: number[]
  petal_length: number[]
  petal_width: number[]
}

export interface IrisApiResponse {
  task_id: string
  status: 'done' | 'error'
  result: string[]
}
