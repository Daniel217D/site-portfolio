export interface DemoApiConfig {
  url: string
  key: string
}

export function useDemoApiConfig(): DemoApiConfig {
  const config = useRuntimeConfig()

  return {
    url: config.public.demoApiUrl,
    key: config.public.demoApiKey
  }
}

