import type { IrisApiResponse } from '~/shared/api/iris'

export function mapIrisResponse(response: IrisApiResponse): string {
  if (response.status === 'error') {
    throw new Error('Модель вернула ошибку при обработке запроса.')
  }

  const species = response.result?.[0]

  if (!species) {
    throw new Error('Demo API вернул пустой результат.')
  }

  return species
}
