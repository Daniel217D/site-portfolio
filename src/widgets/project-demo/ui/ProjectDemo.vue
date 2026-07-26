<script setup lang="ts">
import type { Project } from '~/entities/project'
import { useIrisDemo } from '~/features/demo-api-request'

defineProps<{
  project: Project
}>()

const fields = [
  { key: 'sepal_length', label: 'Длина чашелистика', placeholder: '5.1' },
  { key: 'sepal_width', label: 'Ширина чашелистика', placeholder: '3.5' },
  { key: 'petal_length', label: 'Длина лепестка', placeholder: '1.4' },
  { key: 'petal_width', label: 'Ширина лепестка', placeholder: '0.2' }
] as const

const { rows, state, canSubmit, addRow, removeRow, submit } = useIrisDemo()
</script>

<template>
  <section class="demo-section" aria-label="Демо проекта">
    <div>
      <p class="eyebrow">
        Демо
      </p>
      <h2>Классификатор ирисов</h2>
      <p>
        Введите признаки одного или нескольких цветков — демо отправит их во внешний ML API
        и покажет предсказанный вид справа от каждой строки.
      </p>
    </div>

    <form class="demo-form" @submit.prevent="submit">
      <div class="demo-table">
        <div class="demo-head">
          <span v-for="field in fields" :key="field.key">{{ field.label }}</span>
          <span>Результат</span>
          <span aria-hidden="true" />
        </div>

        <div v-for="(row, index) in rows" :key="index" class="demo-row">
          <input
            v-for="field in fields"
            :key="field.key"
            v-model="row[field.key]"
            type="number"
            step="0.1"
            min="0"
            inputmode="decimal"
            :placeholder="field.placeholder"
            :aria-label="`${field.label}, строка ${index + 1}`"
          >
          <span
            class="demo-cell-result"
            :class="{ 'is-filled': state.status === 'success' && state.results[index] }"
          >
            {{ state.status === 'success' ? state.results[index] : '—' }}
          </span>
          <button
            type="button"
            class="demo-remove"
            :disabled="rows.length <= 1"
            :aria-label="`Удалить строку ${index + 1}`"
            @click="removeRow(index)"
          >
            ×
          </button>
        </div>
      </div>

      <div class="demo-controls">
        <button type="button" class="demo-secondary" @click="addRow">
          Добавить строку
        </button>
        <button type="submit" :disabled="!canSubmit">
          {{ state.status === 'loading' ? 'Определяем...' : 'Определить виды' }}
        </button>
      </div>
    </form>

    <p v-if="state.status === 'error'" class="demo-error">
      {{ state.error }}
    </p>
  </section>
</template>

<style scoped>
.demo-section {
  display: grid;
  gap: 18px;
  padding: 24px;
  border: 1px solid var(--color-line);
  border-radius: 8px;
  background: rgb(255 250 240 / 72%);
}

h2,
p {
  margin: 0;
}

p {
  color: var(--color-muted);
  line-height: 1.55;
}

.demo-form {
  display: grid;
  gap: 16px;
}

.demo-table {
  display: grid;
  gap: 10px;
  overflow-x: auto;
}

.demo-head,
.demo-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(90px, 1fr)) minmax(110px, 0.8fr) 40px;
  gap: 10px;
  align-items: center;
  min-width: 560px;
}

.demo-head {
  font-weight: 700;
  font-size: 0.85rem;
  color: var(--color-muted);
}

input {
  width: 100%;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  padding: 10px;
  background: var(--color-surface);
  color: var(--color-ink);
}

.demo-cell-result {
  padding: 10px;
  border-radius: 6px;
  background: var(--color-surface);
  color: var(--color-muted);
  text-align: center;
}

.demo-cell-result.is-filled {
  color: var(--color-ink);
  font-weight: 700;
}

.demo-remove {
  width: 36px;
  height: 36px;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: var(--color-surface);
  color: var(--color-ink);
  cursor: pointer;
  font-size: 1.2rem;
  line-height: 1;
}

.demo-remove:disabled {
  cursor: not-allowed;
  opacity: 0.4;
}

.demo-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

button[type='submit'],
.demo-secondary {
  min-height: 42px;
  border-radius: 6px;
  padding: 0 16px;
  cursor: pointer;
  font-weight: 700;
}

button[type='submit'] {
  border: 0;
  background: var(--color-accent);
  color: white;
}

button[type='submit']:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.demo-secondary {
  border: 1px solid var(--color-line);
  background: var(--color-surface);
  color: var(--color-ink);
}

.demo-error {
  padding: 12px;
  border-radius: 6px;
  background: var(--color-surface);
  color: #9b2f1f;
}
</style>
