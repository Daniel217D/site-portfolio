import { IRIS_FIELD_META } from '~/features/iris-draw'
import type { NormalizedDots, SpeciesVisual } from '~/features/iris-draw'

// Canvas-only illustration helpers for the draw demo. Side-effectful (they draw
// on a 2D context) and view-only, so they live in the widget and are not unit
// tested — node has no canvas. Pure math stays in features/iris-draw/model.

const PADDING = 46
const DOT_RADIUS = 8

const COLOR = {
  axis: 'rgba(120, 110, 100, 0.28)',
  shape: 'rgba(200, 90, 58, 0.16)',
  shapeLine: 'rgba(200, 90, 58, 0.55)',
  dot: '#c85a3a',
  dotCore: '#ffffff',
  ink: '#4a3f38',
  muted: '#8a7f76',
  petalStroke: 'rgba(0, 0, 0, 0.12)'
}

interface Point {
  x: number
  y: number
}

function centreOf(size: number): Point {
  return { x: size / 2, y: size / 2 }
}

function maxRadiusOf(size: number): number {
  return size / 2 - PADDING
}

export function irisLayout(size: number): { centreX: number, centreY: number, maxRadius: number } {
  const centre = centreOf(size)
  return { centreX: centre.x, centreY: centre.y, maxRadius: maxRadiusOf(size) }
}

export function dotPoint(size: number, angle: number, normalized: number): Point {
  const centre = centreOf(size)
  const radius = maxRadiusOf(size) * normalized
  return {
    x: centre.x + Math.cos(angle) * radius,
    y: centre.y + Math.sin(angle) * radius
  }
}

export function renderInput(ctx: CanvasRenderingContext2D, size: number, dots: NormalizedDots): void {
  const centre = centreOf(size)
  const maxRadius = maxRadiusOf(size)

  ctx.clearRect(0, 0, size, size)

  // Axes.
  ctx.strokeStyle = COLOR.axis
  ctx.lineWidth = 1
  for (const meta of IRIS_FIELD_META) {
    ctx.beginPath()
    ctx.moveTo(centre.x, centre.y)
    ctx.lineTo(centre.x + Math.cos(meta.angle) * maxRadius, centre.y + Math.sin(meta.angle) * maxRadius)
    ctx.stroke()
  }

  // Flower shape: polygon through the four dots.
  const points = IRIS_FIELD_META.map((meta) => dotPoint(size, meta.angle, dots[meta.field]))
  ctx.beginPath()
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y)
    else ctx.lineTo(point.x, point.y)
  })
  ctx.closePath()
  ctx.fillStyle = COLOR.shape
  ctx.fill()
  ctx.strokeStyle = COLOR.shapeLine
  ctx.lineWidth = 2
  ctx.stroke()

  // Dots + labels.
  ctx.font = '600 12px system-ui, sans-serif'
  ctx.textBaseline = 'middle'
  IRIS_FIELD_META.forEach((meta, index) => {
    const point = points[index]

    ctx.beginPath()
    ctx.arc(point.x, point.y, DOT_RADIUS, 0, Math.PI * 2)
    ctx.fillStyle = COLOR.dot
    ctx.fill()
    ctx.beginPath()
    ctx.arc(point.x, point.y, DOT_RADIUS - 4, 0, Math.PI * 2)
    ctx.fillStyle = COLOR.dotCore
    ctx.fill()

    // Label near the axis end. Horizontal labels are anchored to the canvas
    // edges so long words stay fully inside; vertical ones are centred.
    const cos = Math.cos(meta.angle)
    const sin = Math.sin(meta.angle)
    let labelX = centre.x
    if (cos > 0.3) {
      ctx.textAlign = 'right'
      labelX = size - 6
    } else if (cos < -0.3) {
      ctx.textAlign = 'left'
      labelX = 6
    } else {
      ctx.textAlign = 'center'
    }
    const labelY = centre.y + sin * (maxRadius + 16)
    ctx.fillStyle = COLOR.muted
    ctx.fillText(meta.short, labelX, labelY)
  })

  // Centre pin.
  ctx.beginPath()
  ctx.arc(centre.x, centre.y, 3, 0, Math.PI * 2)
  ctx.fillStyle = COLOR.muted
  ctx.fill()
}

export function renderResultFlower(ctx: CanvasRenderingContext2D, size: number, visual: SpeciesVisual): void {
  const centre = centreOf(size)
  const maxRadius = maxRadiusOf(size)
  const coreRadius = maxRadius * 0.16

  ctx.clearRect(0, 0, size, size)

  // Petals radiating from the centre.
  for (let index = 0; index < visual.petalCount; index += 1) {
    const angle = (index / visual.petalCount) * Math.PI * 2
    const petalLength = maxRadius * visual.petalLength
    const petalWidth = maxRadius * visual.petalWidth

    ctx.save()
    ctx.translate(centre.x, centre.y)
    ctx.rotate(angle)
    ctx.beginPath()
    ctx.ellipse(coreRadius + petalLength / 2, 0, petalLength / 2, petalWidth / 2, 0, 0, Math.PI * 2)
    ctx.fillStyle = visual.color
    ctx.globalAlpha = 0.82
    ctx.fill()
    ctx.globalAlpha = 1
    ctx.strokeStyle = COLOR.petalStroke
    ctx.lineWidth = 1
    ctx.stroke()
    ctx.restore()
  }

  // Core.
  ctx.beginPath()
  ctx.arc(centre.x, centre.y, coreRadius, 0, Math.PI * 2)
  ctx.fillStyle = visual.coreColor
  ctx.fill()

  // Caption.
  ctx.fillStyle = COLOR.ink
  ctx.font = '700 13px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillText(visual.label, centre.x, size - 14)
}

export function renderPlaceholder(ctx: CanvasRenderingContext2D, size: number, text: string): void {
  const centre = centreOf(size)

  ctx.clearRect(0, 0, size, size)
  ctx.fillStyle = COLOR.muted
  ctx.font = '500 14px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, centre.x, centre.y)
}
