import type { IrisApiResponse } from '~/shared/api/iris'

// The draw demo sends a single sample, so it needs only the first predicted label.
export function parseSpecies(response: IrisApiResponse): string {
  if (response.status === 'error') {
    throw new Error('Модель вернула ошибку при обработке запроса.')
  }

  const result = response.result

  if (!Array.isArray(result) || result.length < 1 || !result[0]) {
    throw new Error('Demo API вернул пустой результат.')
  }

  return result[0]
}
