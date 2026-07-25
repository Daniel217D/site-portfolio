<script setup lang="ts">
import type { Project } from '~/entities/project'

defineProps<{
  project: Project
}>()
</script>

<template>
  <main class="page-shell">
    <section class="section">
      <div class="container">
        <NuxtLink class="eyebrow" to="/p">
          Проекты
        </NuxtLink>
        <h1 class="headline">
          {{ project.title }}
        </h1>
        <p class="lead">
          {{ project.summary }}
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container project-layout">
        <article>
          <p class="eyebrow">
            Обзор
          </p>
          <h2>Альфа-страница проекта</h2>
          <p>
            Это первая статическая реализация шаблона проекта. Простое текстовое описание остаётся прямо в странице, а для презентации и демо выделены отдельные секции.
          </p>
        </article>

        <slot name="presentation" />
        <slot name="demo" />
      </div>
    </section>
  </main>
</template>

<style scoped>
.project-layout {
  display: grid;
  gap: 24px;
}

article {
  max-width: 760px;
}

h2 {
  margin: 0 0 12px;
  font-size: clamp(1.8rem, 3vw, 2.6rem);
}

p {
  color: var(--color-muted);
  line-height: 1.65;
}
</style>
