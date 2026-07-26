import type { ApiConfig } from '~/shared/config/api'
import type { IrisApiRequest, IrisApiResponse, IrisSample } from './types'

export const IRIS_ENDPOINT = '/tasks/iris'

export function toRequestBody(sample: IrisSample): IrisApiRequest {
  return {
    sepal_length: [sample.sepal_length],
    sepal_width: [sample.sepal_width],
    petal_length: [sample.petal_length],
    petal_width: [sample.petal_width]
  }
}

export async function requestIris(
  config: ApiConfig,
  sample: IrisSample
): Promise<IrisApiResponse> {
  if (!config.baseUrl) {
    throw new Error('Базовый URL API пока не настроен.')
  }

  const url = `${config.baseUrl.replace(/\/$/, '')}${IRIS_ENDPOINT}`

  return await $fetch<IrisApiResponse>(url, {
    method: 'POST',
    headers: config.token ? { Authorization: `Bearer ${config.token}` } : undefined,
    body: toRequestBody(sample)
  })
}
