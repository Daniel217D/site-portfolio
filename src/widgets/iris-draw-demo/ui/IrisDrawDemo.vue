<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Project } from '~/entities/project'
import { IRIS_PRESETS, spanToNorm, speciesVisual, useIrisDraw } from '~/features/iris-draw'
import type { IrisDim, IrisField, IrisPreset } from '~/features/iris-draw'
import { computeHandles, renderInput, renderPlaceholder, renderResultFlower, spanLimits } from './renderIris'

defineProps<{
  project: Project
}>()

const SIZE = 360
const GRAB_RADIUS = 26

const inputCanvas = ref<HTMLCanvasElement | null>(null)
const resultCanvas = ref<HTMLCanvasElement | null>(null)

let inputCtx: CanvasRenderingContext2D | null = null
let resultCtx: CanvasRenderingContext2D | null = null

const presets = IRIS_PRESETS
const { dots, state, setDot, setSample, schedulePredict, cancelPredict, predict } = useIrisDraw()

function applyPreset(preset: IrisPreset) {
  void setSample(preset.sample)
}

interface ActiveHandle {
  field: IrisField
  dim: IrisDim
  centreX: number
  centreY: number
}

let active: ActiveHandle | null = null

function setupCanvas(canvas: HTMLCanvasElement): CanvasRenderingContext2D | null {
  const dpr = window.devicePixelRatio || 1
  canvas.width = SIZE * dpr
  canvas.height = SIZE * dpr
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  ctx.scale(dpr, dpr)
  return ctx
}

function drawInput() {
  if (inputCtx) renderInput(inputCtx, SIZE, dots)
}

function drawResult() {
  if (!resultCtx) return

  if (state.status === 'idle') {
    renderPlaceholder(resultCtx, SIZE, 'Меняйте ромбы слева')
    return
  }
  if (state.status === 'loading') {
    renderPlaceholder(resultCtx, SIZE, 'Определяем вид…')
    return
  }
  if (state.status === 'error') {
    renderPlaceholder(resultCtx, SIZE, 'Ошибка запроса')
    return
  }

  const visual = speciesVisual(state.species)
  if (visual) renderResultFlower(resultCtx, SIZE, visual)
  else renderPlaceholder(resultCtx, SIZE, state.species)
}

function pointerPos(event: PointerEvent): { x: number, y: number } {
  const canvas = inputCanvas.value
  if (!canvas) return { x: 0, y: 0 }
  const rect = canvas.getBoundingClientRect()
  return {
    x: ((event.clientX - rect.left) / rect.width) * SIZE,
    y: ((event.clientY - rect.top) / rect.height) * SIZE
  }
}

function nearestHandle(x: number, y: number): ActiveHandle | null {
  let best: ActiveHandle | null = null
  let bestDistance = GRAB_RADIUS

  for (const handle of computeHandles(SIZE, dots)) {
    const distance = Math.hypot(handle.x - x, handle.y - y)
    if (distance <= bestDistance) {
      bestDistance = distance
      best = { field: handle.field, dim: handle.dim, centreX: handle.centreX, centreY: handle.centreY }
    }
  }

  return best
}

function moveActive(x: number, y: number) {
  if (!active) return
  const limits = spanLimits(SIZE, active.dim)
  const span = active.dim === 'length' ? Math.abs(y - active.centreY) : Math.abs(x - active.centreX)
  setDot(active.field, spanToNorm(span, limits.min, limits.max))
}

function onPointerDown(event: PointerEvent) {
  const { x, y } = pointerPos(event)
  const handle = nearestHandle(x, y)
  if (!handle) return

  active = handle
  cancelPredict()
  inputCanvas.value?.setPointerCapture(event.pointerId)
  moveActive(x, y)
}

function onPointerMove(event: PointerEvent) {
  if (!active) return
  const { x, y } = pointerPos(event)
  moveActive(x, y)
}

function onPointerUp(event: PointerEvent) {
  if (!active) return
  active = null
  inputCanvas.value?.releasePointerCapture(event.pointerId)
  schedulePredict()
}

watch(dots, drawInput, { deep: true })
watch(() => [state.status, state.species, state.error], drawResult)

onMounted(() => {
  if (inputCanvas.value) inputCtx = setupCanvas(inputCanvas.value)
  if (resultCanvas.value) resultCtx = setupCanvas(resultCanvas.value)
  drawInput()
  drawResult()
  // Predict the default sample right away so the page opens with a result.
  void predict()
})

onBeforeUnmount(() => {
  cancelPredict()
})
</script>

<template>
  <section class="demo-section" aria-label="Демо: рисование ириса">
    <div>
      <p class="eyebrow">
        Демо
      </p>
      <h2>Нарисуйте ирис</h2>
      <p>
        Два ромба: верхний — лепесток, нижний — чашелистик. Тяните вершины, чтобы менять диагонали:
        вертикаль задаёт длину, горизонталь — ширину. Кнопки нет: как только вы отпускаете вершину,
        демо само отправляет запрос и рисует предсказанный вид справа.
      </p>
    </div>

    <div class="draw-grid">
      <figure class="draw-cell">
        <canvas
          ref="inputCanvas"
          class="draw-canvas is-interactive"
          aria-label="Холст для ввода признаков ириса"
          @pointerdown="onPointerDown"
          @pointermove="onPointerMove"
          @pointerup="onPointerUp"
          @pointercancel="onPointerUp"
        />
        <figcaption>Вертикаль — длина, горизонталь — ширина</figcaption>
        <div class="preset-buttons">
          <button
            v-for="preset in presets"
            :key="preset.species"
            type="button"
            class="preset-button"
            @click="applyPreset(preset)"
          >
            {{ preset.label }}
          </button>
        </div>
      </figure>

      <figure class="draw-cell">
        <canvas
          ref="resultCanvas"
          class="draw-canvas"
          aria-label="Холст с предсказанным видом ириса"
        />
        <figcaption>
          {{ state.status === 'success' ? 'Предсказанный вид' : 'Результат' }}
        </figcaption>
      </figure>
    </div>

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

.draw-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
  justify-items: center;
}

.draw-cell {
  display: grid;
  gap: 8px;
  margin: 0;
  justify-items: center;
}

.draw-canvas {
  width: min(320px, 100%);
  aspect-ratio: 1 / 1;
  border: 1px solid var(--color-line);
  border-radius: 8px;
  background: var(--color-surface);
  touch-action: none;
}

.draw-canvas.is-interactive {
  cursor: grab;
}

.draw-canvas.is-interactive:active {
  cursor: grabbing;
}

figcaption {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--color-muted);
}

.preset-buttons {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.preset-button {
  min-height: 36px;
  padding: 0 14px;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: var(--color-surface);
  color: var(--color-ink);
  font-weight: 700;
  cursor: pointer;
}

.preset-button:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.demo-error {
  padding: 12px;
  border-radius: 6px;
  background: var(--color-surface);
  color: #9b2f1f;
}
</style>
