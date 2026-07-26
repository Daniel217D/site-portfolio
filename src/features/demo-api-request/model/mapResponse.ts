import type { IrisApiResponse } from '~/shared/api/iris'

export function mapIrisResponse(response: IrisApiResponse, expectedCount: number): string[] {
  if (response.status === 'error') {
    throw new Error('Модель вернула ошибку при обработке запроса.')
  }

  const result = response.result

  if (!Array.isArray(result) || result.length !== expectedCount) {
    throw new Error('Demo API вернул неполный результат.')
  }

  return result
}
