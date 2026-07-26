import type { ApiConfig } from '~/shared/config/api'
import type { IrisApiRequest, IrisApiResponse, IrisSample } from './types'

export const IRIS_ENDPOINT = '/tasks/iris'

export function toRequestBody(samples: IrisSample[]): IrisApiRequest {
  return {
    sepal_length: samples.map((sample) => sample.sepal_length),
    sepal_width: samples.map((sample) => sample.sepal_width),
    petal_length: samples.map((sample) => sample.petal_length),
    petal_width: samples.map((sample) => sample.petal_width)
  }
}

export async function requestIris(
  config: ApiConfig,
  samples: IrisSample[]
): Promise<IrisApiResponse> {
  if (!config.baseUrl) {
    throw new Error('Базовый URL API пока не настроен.')
  }

  const url = `${config.baseUrl.replace(/\/$/, '')}${IRIS_ENDPOINT}`

  return await $fetch<IrisApiResponse>(url, {
    method: 'POST',
    headers: config.token ? { Authorization: `Bearer ${config.token}` } : undefined,
    body: toRequestBody(samples)
  })
}
