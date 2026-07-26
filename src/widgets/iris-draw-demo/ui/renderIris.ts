import { clamp01, fieldFor } from '~/features/iris-draw'
import type { IrisDim, IrisField, IrisPart, NormalizedDots, SpeciesVisual } from '~/features/iris-draw'

// Canvas-only illustration helpers for the draw demo. Side-effectful (they draw
// on a 2D context) and view-only, so they live in the widget and are not unit
// tested — node has no canvas. Pure math stays in features/iris-draw/model.

const DOT_RADIUS = 7
const V_MIN = 12
const H_MIN = 12

const COLOR = {
  petal: 'rgba(125, 63, 181, 0.30)',
  petalLine: 'rgba(125, 63, 181, 0.85)',
  sepal: 'rgba(91, 107, 214, 0.26)',
  sepalLine: 'rgba(91, 107, 214, 0.85)',
  arrow: 'rgba(214, 158, 46, 0.95)',
  handle: '#c85a3a',
  handleCore: '#ffffff',
  ink: '#4a3f38',
  muted: '#8a7f76',
  petalStroke: 'rgba(0, 0, 0, 0.14)'
}

interface Point {
  x: number
  y: number
}

export interface Handle {
  field: IrisField
  part: IrisPart
  dim: IrisDim
  x: number
  y: number
  centreX: number
  centreY: number
}

interface Rhombus {
  part: IrisPart
  cx: number
  cy: number
  halfV: number
  halfH: number
}

function vMax(size: number): number {
  return size * 0.2
}

function hMax(size: number): number {
  return size * 0.26
}

// Vertical span limits are for `length` (vertical diagonal), horizontal for `width`.
export function spanLimits(size: number, dim: IrisDim): { min: number, max: number } {
  return dim === 'length' ? { min: V_MIN, max: vMax(size) } : { min: H_MIN, max: hMax(size) }
}

function partCentreY(size: number, part: IrisPart): number {
  return part === 'petal' ? size * 0.3 : size * 0.7
}

function rhombusFor(size: number, part: IrisPart, dots: NormalizedDots): Rhombus {
  const halfV = V_MIN + clamp01(dots[fieldFor(part, 'length')]) * (vMax(size) - V_MIN)
  const halfH = H_MIN + clamp01(dots[fieldFor(part, 'width')]) * (hMax(size) - H_MIN)
  return { part, cx: size / 2, cy: partCentreY(size, part), halfV, halfH }
}

function rhombi(size: number, dots: NormalizedDots): Rhombus[] {
  return [rhombusFor(size, 'petal', dots), rhombusFor(size, 'sepal', dots)]
}

// The four vertices of every rhombus become draggable handles (top/bottom edit
// length, left/right edit width).
export function computeHandles(size: number, dots: NormalizedDots): Handle[] {
  const handles: Handle[] = []

  for (const r of rhombi(size, dots)) {
    const lengthField = fieldFor(r.part, 'length')
    const widthField = fieldFor(r.part, 'width')
    handles.push(
      { field: lengthField, part: r.part, dim: 'length', x: r.cx, y: r.cy - r.halfV, centreX: r.cx, centreY: r.cy },
      { field: lengthField, part: r.part, dim: 'length', x: r.cx, y: r.cy + r.halfV, centreX: r.cx, centreY: r.cy },
      { field: widthField, part: r.part, dim: 'width', x: r.cx + r.halfH, y: r.cy, centreX: r.cx, centreY: r.cy },
      { field: widthField, part: r.part, dim: 'width', x: r.cx - r.halfH, y: r.cy, centreX: r.cx, centreY: r.cy }
    )
  }

  return handles
}

function arrowHead(ctx: CanvasRenderingContext2D, tip: Point, from: Point): void {
  const angle = Math.atan2(tip.y - from.y, tip.x - from.x)
  const size = 6
  ctx.beginPath()
  ctx.moveTo(tip.x, tip.y)
  ctx.lineTo(tip.x - size * Math.cos(angle - Math.PI / 6), tip.y - size * Math.sin(angle - Math.PI / 6))
  ctx.lineTo(tip.x - size * Math.cos(angle + Math.PI / 6), tip.y - size * Math.sin(angle + Math.PI / 6))
  ctx.closePath()
  ctx.fill()
}

function drawDoubleArrow(ctx: CanvasRenderingContext2D, a: Point, b: Point): void {
  ctx.strokeStyle = COLOR.arrow
  ctx.fillStyle = COLOR.arrow
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(a.x, a.y)
  ctx.lineTo(b.x, b.y)
  ctx.stroke()
  arrowHead(ctx, a, b)
  arrowHead(ctx, b, a)
}

function drawRhombus(ctx: CanvasRenderingContext2D, r: Rhombus, fill: string, line: string): void {
  const top = { x: r.cx, y: r.cy - r.halfV }
  const right = { x: r.cx + r.halfH, y: r.cy }
  const bottom = { x: r.cx, y: r.cy + r.halfV }
  const left = { x: r.cx - r.halfH, y: r.cy }

  ctx.beginPath()
  ctx.moveTo(top.x, top.y)
  ctx.lineTo(right.x, right.y)
  ctx.lineTo(bottom.x, bottom.y)
  ctx.lineTo(left.x, left.y)
  ctx.closePath()
  ctx.fillStyle = fill
  ctx.fill()
  ctx.strokeStyle = line
  ctx.lineWidth = 2
  ctx.stroke()

  // Diagonals as golden double-arrows (echoing the reference photo).
  drawDoubleArrow(ctx, top, bottom)
  drawDoubleArrow(ctx, left, right)

  // Handles at the four vertices.
  for (const point of [top, right, bottom, left]) {
    ctx.beginPath()
    ctx.arc(point.x, point.y, DOT_RADIUS, 0, Math.PI * 2)
    ctx.fillStyle = COLOR.handle
    ctx.fill()
    ctx.beginPath()
    ctx.arc(point.x, point.y, DOT_RADIUS - 3, 0, Math.PI * 2)
    ctx.fillStyle = COLOR.handleCore
    ctx.fill()
  }
}

export function renderInput(ctx: CanvasRenderingContext2D, size: number, dots: NormalizedDots): void {
  ctx.clearRect(0, 0, size, size)

  const petal = rhombusFor(size, 'petal', dots)
  const sepal = rhombusFor(size, 'sepal', dots)

  drawRhombus(ctx, sepal, COLOR.sepal, COLOR.sepalLine)
  drawRhombus(ctx, petal, COLOR.petal, COLOR.petalLine)

  ctx.font = '700 12px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillStyle = COLOR.muted

  ctx.textBaseline = 'bottom'
  ctx.fillText('Лепесток', petal.cx, petal.cy - petal.halfV - 8)

  ctx.textBaseline = 'top'
  ctx.fillText('Чашелистик', sepal.cx, sepal.cy + sepal.halfV + 8)
}

// ---- Output canvas: a stylised but iris-like flower --------------------------

function drawPetal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  angle: number,
  length: number,
  width: number,
  fill: string
): void {
  const tip = { x: cx + Math.cos(angle) * length, y: cy + Math.sin(angle) * length }
  const mid = { x: cx + Math.cos(angle) * length * 0.5, y: cy + Math.sin(angle) * length * 0.5 }
  const perp = angle + Math.PI / 2
  const half = width / 2
  const c1 = { x: mid.x + Math.cos(perp) * half, y: mid.y + Math.sin(perp) * half }
  const c2 = { x: mid.x - Math.cos(perp) * half, y: mid.y - Math.sin(perp) * half }

  ctx.beginPath()
  ctx.moveTo(cx, cy)
  ctx.quadraticCurveTo(c1.x, c1.y, tip.x, tip.y)
  ctx.quadraticCurveTo(c2.x, c2.y, cx, cy)
  ctx.closePath()
  ctx.fillStyle = fill
  ctx.fill()
  ctx.strokeStyle = COLOR.petalStroke
  ctx.lineWidth = 1
  ctx.stroke()
}

const DEG = Math.PI / 180

export function renderResultFlower(ctx: CanvasRenderingContext2D, size: number, visual: SpeciesVisual): void {
  const cx = size / 2
  const cy = size * 0.47
  const maxR = size * 0.38
  const fallLength = maxR * visual.petalLength
  const fallWidth = fallLength * (0.45 + visual.petalWidth * 0.5)
  const standLength = fallLength * 0.82
  const standWidth = standLength * (0.4 + visual.petalWidth * 0.4)

  ctx.clearRect(0, 0, size, size)

  // Three drooping falls (sepals) pointing downward and to the sides.
  ctx.globalAlpha = 0.9
  for (const deg of [40, 90, 140]) {
    drawPetal(ctx, cx, cy, deg * DEG, fallLength, fallWidth, visual.color)
  }

  // Yellow beard/signal along each fall.
  ctx.globalAlpha = 1
  for (const deg of [40, 90, 140]) {
    const angle = deg * DEG
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(angle)
    ctx.beginPath()
    ctx.ellipse(fallLength * 0.34, 0, fallLength * 0.22, fallWidth * 0.12, 0, 0, Math.PI * 2)
    ctx.fillStyle = visual.coreColor
    ctx.fill()
    ctx.restore()
  }

  // Three upright standards (petals) at the top, a lighter tint.
  ctx.globalAlpha = 0.72
  for (const deg of [230, 270, 310]) {
    drawPetal(ctx, cx, cy, deg * DEG, standLength, standWidth, visual.color)
  }
  ctx.globalAlpha = 1

  // Core.
  ctx.beginPath()
  ctx.arc(cx, cy, maxR * 0.12, 0, Math.PI * 2)
  ctx.fillStyle = visual.coreColor
  ctx.fill()

  // Caption.
  ctx.fillStyle = COLOR.ink
  ctx.font = '700 13px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillText(visual.label, cx, size - 14)
}

export function renderPlaceholder(ctx: CanvasRenderingContext2D, size: number, text: string): void {
  ctx.clearRect(0, 0, size, size)
  ctx.fillStyle = COLOR.muted
  ctx.font = '500 14px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, size / 2, size / 2)
}
