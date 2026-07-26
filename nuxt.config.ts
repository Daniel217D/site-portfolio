import { projects } from './src/entities/project/model/projects'

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },
  srcDir: 'src/',
  modules: ['@nuxt/eslint'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: {
        lang: 'ru'
      }
    }
  },
  typescript: {
    strict: true,
    typeCheck: true
  },
  runtimeConfig: {
    public: {
      apiUrlBase: process.env.API_URL_BASE || '',
      apiToken: process.env.API_TOKEN || ''
    }
  },
  nitro: {
    prerender: {
      routes: projects.map((project) => `/p/${project.project_name}`)
    }
  }
})
