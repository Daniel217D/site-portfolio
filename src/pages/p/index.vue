<script setup lang="ts">
import { projects } from '~/entities/project'

useSeoMeta({
  title: 'Проекты | Портфолио ML-проектов',
  description: 'Каталог ML-проектов портфолио.'
})
</script>

<template>
  <main class="page-shell">
    <section class="section">
      <div class="container">
        <p class="eyebrow">
          Каталог
        </p>
        <h1 class="headline">
          Проекты
        </h1>
        <p class="lead">
          Компактный каталог ML-работ с описаниями проектов, встроенными презентациями и интерактивными демо-блоками.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container grid">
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
    </section>
  </main>
</template>
