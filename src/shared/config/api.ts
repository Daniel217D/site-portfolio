export interface ApiConfig {
  baseUrl: string
  token: string
}

export function useApiConfig(): ApiConfig {
  const config = useRuntimeConfig()

  return {
    baseUrl: config.public.apiUrlBase,
    token: config.public.apiToken
  }
}
