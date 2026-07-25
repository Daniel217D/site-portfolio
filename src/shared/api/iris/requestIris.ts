import type { DemoApiConfig } from '~/shared/config/demoApi'
import type { IrisApiRequest, IrisApiResponse, IrisSample } from './types'

export function toRequestBody(sample: IrisSample): IrisApiRequest {
  return {
    sepal_length: [sample.sepal_length],
    sepal_width: [sample.sepal_width],
    petal_length: [sample.petal_length],
    petal_width: [sample.petal_width]
  }
}

export async function requestIris(
  config: DemoApiConfig,
  sample: IrisSample
): Promise<IrisApiResponse> {
  if (!config.url) {
    throw new Error('URL demo API пока не настроен.')
  }

  return await $fetch<IrisApiResponse>(config.url, {
    method: 'POST',
    headers: config.key ? { Authorization: `Bearer ${config.key}` } : undefined,
    body: toRequestBody(sample)
  })
}
