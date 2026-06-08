<script setup lang="ts">
import { projects } from '~/entities/project'

useSeoMeta({
  title: 'Портфолио ML-проектов',
  description: 'Статическое портфолио для ML-проектов, презентаций и интерактивных демо.'
})
</script>

<template>
  <main class="page-shell">
    <section class="section">
      <div class="container">
        <p class="eyebrow">
          Портфолио ML-проектов
        </p>
        <h1 class="headline">
          ML-проекты с понятным контекстом и интерактивными демо.
        </h1>
        <p class="lead">
          Статический сайт для страниц проектов, презентаций Reveal.js и клиентских демо, которые подключаются к внешним ML API.
        </p>
        <div class="link-row">
          <NuxtLink class="button-link" to="/p">
            Смотреть проекты
          </NuxtLink>
          <a class="button-link secondary" href="https://revealjs.com/" target="_blank" rel="noreferrer">
            Reveal.js
          </a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <p class="eyebrow">
          Альфа-каталог
        </p>
        <div class="grid">
          <NuxtLink
            v-for="project in projects"
            :key="project.project_name"
            class="project-card"
            :to="`/p/${project.project_name}`"
          >
            <h2>{{ project.title }}</h2>
            <p>{{ project.summary }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>
