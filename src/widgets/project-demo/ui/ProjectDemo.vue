<script setup lang="ts">
import type { Project } from '~/entities/project'
import { useIrisDemo } from '~/features/demo-api-request'

defineProps<{
  project: Project
}>()

const fields = [
  { key: 'sepal_length', label: 'Длина чашелистика (см)', placeholder: '5.1' },
  { key: 'sepal_width', label: 'Ширина чашелистика (см)', placeholder: '3.5' },
  { key: 'petal_length', label: 'Длина лепестка (см)', placeholder: '1.4' },
  { key: 'petal_width', label: 'Ширина лепестка (см)', placeholder: '0.2' }
] as const

const { form, state, canSubmit, submit } = useIrisDemo()
</script>

<template>
  <section class="demo-section" aria-label="Демо проекта">
    <div>
      <p class="eyebrow">
        Демо
      </p>
      <h2>Классификатор ирисов</h2>
      <p>
        Введите четыре признака цветка — демо отправит их во внешний ML API и покажет предсказанный вид ириса.
      </p>
    </div>

    <form class="demo-form" @submit.prevent="submit">
      <div class="demo-grid">
        <div v-for="field in fields" :key="field.key" class="demo-field">
          <label :for="`iris-${field.key}`">{{ field.label }}</label>
          <input
            :id="`iris-${field.key}`"
            v-model="form[field.key]"
            type="number"
            step="0.1"
            min="0"
            inputmode="decimal"
            :placeholder="field.placeholder"
          >
        </div>
      </div>

      <button type="submit" :disabled="!canSubmit">
        {{ state.status === 'loading' ? 'Определяем...' : 'Определить вид' }}
      </button>
    </form>

    <p v-if="state.status === 'success'" class="demo-result">
      Предсказанный вид: <strong>{{ state.species }}</strong>
    </p>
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
  gap: 14px;
}

.demo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.demo-field {
  display: grid;
  gap: 6px;
}

label {
  font-weight: 700;
}

input {
  width: 100%;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  padding: 12px;
  background: var(--color-surface);
  color: var(--color-ink);
}

button {
  justify-self: start;
  min-height: 42px;
  border: 0;
  border-radius: 6px;
  padding: 0 16px;
  background: var(--color-accent);
  color: white;
  cursor: pointer;
  font-weight: 700;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.demo-result,
.demo-error {
  padding: 12px;
  border-radius: 6px;
  background: var(--color-surface);
}

.demo-error {
  color: #9b2f1f;
}
</style>
