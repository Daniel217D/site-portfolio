<script setup lang="ts">
import type { Project } from '~/entities/project'
import type { DemoRequestState } from '~/features/demo-api-request/model/types'
import { useDemoApiConfig } from '~/shared/config/demoApi'

defineProps<{
  project: Project
}>()

const input = ref('')
const state = reactive<DemoRequestState>({
  status: 'idle',
  result: '',
  error: ''
})
const demoApi = useDemoApiConfig()
const canSubmit = computed(() => input.value.trim().length > 0 && state.status !== 'loading')

async function submitDemo() {
  if (!canSubmit.value) {
    return
  }

  state.status = 'loading'
  state.result = ''
  state.error = ''

  try {
    if (!demoApi.url) {
      throw new Error('URL demo API пока не настроен.')
    }

    const response = await $fetch<{ result?: string }>(demoApi.url, {
      method: 'POST',
      headers: demoApi.key ? { Authorization: `Bearer ${demoApi.key}` } : undefined,
      body: {
        text: input.value
      }
    })

    state.result = response.result || 'Demo API вернул пустой результат.'
    state.status = 'success'
  } catch (error) {
    state.error = error instanceof Error ? error.message : 'Не удалось выполнить demo-запрос.'
    state.status = 'error'
  }
}
</script>

<template>
  <section class="demo-section" aria-label="Демо проекта">
    <div>
      <p class="eyebrow">
        Демо
      </p>
      <h2>Проверь demo-сценарий</h2>
      <p>
        Альфа-демо использует публичную runtime-конфигурацию и будет готово к подключению, когда внешний адрес API станет доступен.
      </p>
    </div>

    <form class="demo-form" @submit.prevent="submitDemo">
      <label for="demo-input">Текст для анализа</label>
      <textarea
        id="demo-input"
        v-model="input"
        rows="4"
        placeholder="Введите короткую фразу для демо-запроса"
      />
      <button type="submit" :disabled="!canSubmit">
        {{ state.status === 'loading' ? 'Выполняется...' : 'Запустить демо' }}
      </button>
    </form>

    <p v-if="state.status === 'success'" class="demo-result">
      {{ state.result }}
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
  gap: 10px;
}

label {
  font-weight: 700;
}

textarea {
  width: 100%;
  resize: vertical;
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
