import type { KeyGeometry, KeyboardKeyData } from './KeyboardKey.ts'
import { renderKeyboardKey } from './Keyboard.ts'
import { go60Geometry } from './go60Layout.ts'

type LetterSeat = {
  id: string
  letter: string
  glyph: string
  name: string
  primarySize?: number
  primaryClassName?: string
  className?: string
}

type ComboSeat = {
  id: string
  primary: string
  primarySize: number
  primaryClassName: string
  className: string
  ariaLabel: string
}

type HandDefinition = {
  id: 'left' | 'right'
  heading: string
  holdLabel: string
  releaseLabel: string
  thumbLabel: string
  thumbId: string
  seats: LetterSeat[]
  combo: ComboSeat
}

type HandDemo = {
  definition: HandDefinition
  pointerId: number | null
  keyHeld: boolean
  latched: boolean
  letters: HTMLElement[]
  combo: HTMLElement
  thumb: HTMLElement
  button: HTMLButtonElement
  status: HTMLParagraphElement
  keys: HTMLElement
  controls: HTMLElement
  endHold: ((event: PointerEvent) => void) | null
}

type Bounds = {
  minX: number
  minY: number
  maxX: number
  maxY: number
}

const leftHand: HandDefinition = {
  id: 'left',
  heading: 'Left hand',
  holdLabel: 'Hold left Home Row',
  releaseLabel: 'Release left Home Row',
  thumbLabel: 'Left Home Row thumb',
  thumbId: 'lh-thumb-layer',
  seats: [
    { id: 'lh-c1-r2', letter: 'a', glyph: '⌃', name: 'control' },
    { id: 'lh-c2-r2', letter: 'r', glyph: '⌥', name: 'option' },
    { id: 'lh-c3-r2', letter: 's', glyph: '⇧', name: 'shift' },
    { id: 'lh-c4-r2', letter: 't', glyph: '⌘', name: 'command' }
  ],
  combo: {
    id: 'lh-c4-r3',
    primary: 'v',
    primarySize: 18,
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'v'
  }
}

const rightHand: HandDefinition = {
  id: 'right',
  heading: 'Right hand',
  holdLabel: 'Hold right Home Row',
  releaseLabel: 'Release right Home Row',
  thumbLabel: 'Right Home Row thumb',
  thumbId: 'rh-thumb-mod',
  seats: [
    { id: 'rh-c4-r2', letter: 'n', glyph: '⌘', name: 'command' },
    { id: 'rh-c3-r2', letter: 'e', glyph: '⇧', name: 'shift' },
    { id: 'rh-c2-r2', letter: 'i', glyph: '⌥', name: 'option' },
    { id: 'rh-c1-r2', letter: 'o', glyph: '⌃', name: 'control' }
  ],
  combo: {
    id: 'rh-c4-r3',
    primary: 'space',
    primarySize: 14,
    primaryClassName: 'label-tight',
    className: 'key-orange',
    ariaLabel: 'space'
  }
}

const sceneIds = [
  ...leftHand.seats.map((seat) => seat.id),
  leftHand.combo.id,
  leftHand.thumbId,
  ...rightHand.seats.map((seat) => seat.id),
  rightHand.combo.id,
  rightHand.thumbId
]

function geometryFor(id: string): KeyGeometry {
  const geometry = go60Geometry.find((item) => item.id === id)
  if (!geometry) throw new Error(`Missing Go60 geometry: ${id}`)
  return geometry
}

function boundsOf(geometry: KeyGeometry): Bounds {
  const radians = geometry.rotation * Math.PI / 180
  const cos = Math.cos(radians)
  const sin = Math.sin(radians)
  const corners = [
    [0, 0],
    [geometry.width, 0],
    [0, geometry.height],
    [geometry.width, geometry.height]
  ]
  const bounds = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity }
  for (const [x, y] of corners) {
    const rotatedX = geometry.x + x * cos - y * sin
    const rotatedY = geometry.y + x * sin + y * cos
    bounds.minX = Math.min(bounds.minX, rotatedX)
    bounds.minY = Math.min(bounds.minY, rotatedY)
    bounds.maxX = Math.max(bounds.maxX, rotatedX)
    bounds.maxY = Math.max(bounds.maxY, rotatedY)
  }
  return bounds
}

function unionBounds(ids: string[]): Bounds {
  return ids.map((id) => boundsOf(geometryFor(id))).reduce((bounds, item) => ({
    minX: Math.min(bounds.minX, item.minX),
    minY: Math.min(bounds.minY, item.minY),
    maxX: Math.max(bounds.maxX, item.maxX),
    maxY: Math.max(bounds.maxY, item.maxY)
  }))
}

const scene = unionBounds(sceneIds)
const leftCluster = unionBounds([...leftHand.seats.map((seat) => seat.id), leftHand.combo.id, leftHand.thumbId])
const rightCluster = unionBounds([...rightHand.seats.map((seat) => seat.id), rightHand.combo.id, rightHand.thumbId])

function place(id: string): KeyGeometry {
  const geometry = geometryFor(id)
  return {
    ...geometry,
    x: geometry.x - scene.minX,
    y: geometry.y - scene.minY
  }
}

function isActive(demo: HandDemo): boolean {
  return demo.pointerId !== null || demo.keyHeld || demo.latched
}

function letterKey(seat: LetterSeat, active: boolean): KeyboardKeyData {
  const geometry = place(seat.id)
  if (!active) {
    return {
      ...geometry,
      primary: seat.letter,
      primarySize: seat.primarySize ?? 18,
      primaryPlacement: 'center',
      primaryClassName: seat.primaryClassName ?? 'key-home',
      className: seat.className ?? 'key-blue',
      ariaLabel: seat.letter
    }
  }
  return {
    ...geometry,
    primary: seat.name,
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [{ text: seat.glyph, placement: 'top', size: 16, className: 'key-home' }],
    className: 'key-yellow',
    ariaLabel: `${seat.glyph} ${seat.name}`
  }
}

function comboKey(seat: ComboSeat, active: boolean): KeyboardKeyData {
  const geometry = place(seat.id)
  if (!active) {
    return {
      ...geometry,
      primary: seat.primary,
      primarySize: seat.primarySize,
      primaryPlacement: 'center',
      primaryClassName: seat.primaryClassName,
      className: seat.className,
      ariaLabel: seat.ariaLabel
    }
  }
  return {
    ...geometry,
    primary: '⌘\n⌥\n⌃',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'key-mods',
    className: 'key-yellow',
    ariaLabel: 'command option control'
  }
}

function thumbKey(definition: HandDefinition): KeyboardKeyData {
  return {
    ...place(definition.thumbId),
    primary: 'row',
    primarySize: 20,
    primaryPlacement: 'bottom',
    primaryClassName: 'key-home-row',
    secondary: [{ text: 'home', placement: 'top', size: 20, className: 'key-home-row' }],
    className: 'key-yellow',
    ariaLabel: definition.thumbLabel
  }
}

function paint(demo: HandDemo): void {
  const active = isActive(demo)
  const state = active ? 'modifiers' : 'normal'
  demo.letters.forEach((letter, index) => {
    const next = renderKeyboardKey(letterKey(demo.definition.seats[index], active), index)
    letter.replaceWith(next)
    demo.letters[index] = next
  })
  const combo = renderKeyboardKey(comboKey(demo.definition.combo, active), demo.definition.seats.length)
  demo.combo.replaceWith(combo)
  demo.combo = combo
  demo.thumb.classList.toggle('is-active', active)
  demo.thumb.setAttribute('aria-pressed', String(active))
  demo.button.textContent = demo.latched ? demo.definition.releaseLabel : demo.definition.holdLabel
  demo.button.setAttribute('aria-pressed', String(demo.latched))
  demo.status.textContent = active ? 'Modifiers active' : 'Normal typing active'
  demo.status.classList.toggle('is-active', active)
  demo.keys.dataset.state = state
  demo.controls.dataset.state = state
}

function releasePointer(demo: HandDemo, pointerId: number): void {
  if (demo.pointerId !== pointerId) return
  if (demo.endHold) {
    document.removeEventListener('pointerup', demo.endHold)
    document.removeEventListener('pointercancel', demo.endHold)
    demo.endHold = null
  }
  demo.pointerId = null
  paint(demo)
}

function bindThumb(demo: HandDemo): void {
  const thumb = demo.thumb
  thumb.classList.add('home-row-thumb')
  thumb.setAttribute('role', 'button')
  thumb.tabIndex = 0
  thumb.setAttribute('aria-pressed', 'false')

  thumb.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || demo.pointerId !== null) return
    demo.pointerId = event.pointerId
    const endHold = (endEvent: PointerEvent) => releasePointer(demo, endEvent.pointerId)
    demo.endHold = endHold
    document.addEventListener('pointerup', endHold)
    document.addEventListener('pointercancel', endHold)
    try {
      thumb.setPointerCapture(event.pointerId)
    } catch {
      // Document listeners still release the hold when capture is unavailable.
    }
    paint(demo)
  })
  thumb.addEventListener('pointercancel', (event) => releasePointer(demo, event.pointerId))
  thumb.addEventListener('lostpointercapture', (event) => releasePointer(demo, event.pointerId))
  thumb.addEventListener('contextmenu', (event) => event.preventDefault())

  thumb.addEventListener('keydown', (event) => {
    if (event.repeat) return
    if (event.key !== ' ' && event.key !== 'Enter') return
    event.preventDefault()
    demo.keyHeld = true
    paint(demo)
  })
  thumb.addEventListener('keyup', (event) => {
    if (event.key !== ' ' && event.key !== 'Enter') return
    if (!demo.keyHeld) return
    demo.keyHeld = false
    paint(demo)
  })
  thumb.addEventListener('blur', () => {
    if (!demo.keyHeld) return
    demo.keyHeld = false
    paint(demo)
  })
}

function createHandDemo(definition: HandDefinition, board: HTMLElement): HandDemo {
  const keys = document.createElement('div')
  keys.className = 'home-row-keys'
  keys.dataset.hand = definition.id
  keys.dataset.state = 'normal'

  const letters = definition.seats.map((seat, index) => {
    const key = renderKeyboardKey(letterKey(seat, false), index)
    keys.append(key)
    return key
  })
  const combo = renderKeyboardKey(comboKey(definition.combo, false), definition.seats.length)
  const thumb = renderKeyboardKey(thumbKey(definition), definition.seats.length + 1)
  keys.append(combo, thumb)
  board.append(keys)

  const controls = document.createElement('section')
  controls.className = 'home-row-hand'
  controls.dataset.hand = definition.id
  controls.dataset.state = 'normal'

  const heading = document.createElement('h3')
  heading.textContent = definition.heading

  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'home-row-toggle'
  button.textContent = definition.holdLabel
  button.setAttribute('aria-pressed', 'false')

  const status = document.createElement('p')
  status.className = 'home-row-status'
  status.textContent = 'Normal typing active'

  controls.append(button, status)

  const demo: HandDemo = {
    definition,
    pointerId: null,
    keyHeld: false,
    latched: false,
    letters,
    combo,
    thumb,
    button,
    status,
    keys,
    controls,
    endHold: null
  }
  bindThumb(demo)
  button.addEventListener('click', () => {
    demo.latched = !demo.latched
    paint(demo)
  })
  controls.prepend(heading)
  return demo
}

function createNote(className: string, lines: string[]): HTMLParagraphElement {
  const note = document.createElement('p')
  note.className = className
  lines.forEach((line, index) => {
    if (index > 0) note.append(document.createElement('br'))
    note.append(line)
  })
  return note
}

function alignRow(left: HTMLElement, right: HTMLElement): HTMLElement {
  const row = document.createElement('div')
  row.className = 'home-row-align'
  right.style.gridColumn = '3'
  row.append(left, right)
  return row
}

export type LeftHandIdle = {
  letters: Array<{
    letter: string
    primaryClassName?: string
  }>
  combo: {
    primary: string
    primaryClassName?: string
    className?: string
  }
}

export function createHomeRowModifiersPanel(
  editionLabel: string,
  spaceClassName = 'key-orange',
  spaceOnHomeRow = false,
  leftIdle?: LeftHandIdle
): HTMLElement {
  const panel = document.createElement('section')
  panel.className = 'panel home-row-panel'
  panel.dataset.panel = 'home-row-modifiers'

  const head = document.createElement('header')
  head.className = 'panel-head'

  const heading = document.createElement('h2')
  heading.textContent = 'Home Row Modifiers'

  const meta = document.createElement('p')
  meta.className = 'panel-meta'
  meta.textContent = `midGard · ${editionLabel}`

  head.append(heading, meta)

  const board = document.createElement('div')
  board.className = 'home-row-board'
  const left = createHandDemo({
    ...leftHand,
    seats: leftIdle
      ? leftHand.seats.map((seat, index) => ({
          ...seat,
          letter: leftIdle.letters[index]?.letter ?? seat.letter,
          primaryClassName: leftIdle.letters[index]?.primaryClassName ?? seat.primaryClassName
        }))
      : leftHand.seats,
    combo: leftIdle
      ? {
          ...leftHand.combo,
          primary: leftIdle.combo.primary,
          primaryClassName: leftIdle.combo.primaryClassName ?? leftHand.combo.primaryClassName,
          className: leftIdle.combo.className ?? leftHand.combo.className,
          ariaLabel: leftIdle.combo.primary
        }
      : leftHand.combo
  }, board)
  const right = createHandDemo({
    ...rightHand,
    seats: spaceOnHomeRow
      ? rightHand.seats.map((seat, index) => index === 0
        ? {
            ...seat,
            letter: 'space',
            primarySize: 14,
            primaryClassName: 'label-tight',
            className: spaceClassName
          }
        : seat)
      : rightHand.seats,
    combo: spaceOnHomeRow
      ? {
          id: 'rh-c4-r3',
          primary: 'n',
          primarySize: 18,
          primaryClassName: 'key-home',
          className: 'key-blue',
          ariaLabel: 'n'
        }
      : { ...rightHand.combo, className: spaceClassName }
  }, board)

  const frame = document.createElement('div')
  frame.className = 'home-row-frame'
  frame.append(board)

  const center = document.createElement('div')
  center.className = 'home-row-center'
  center.style.setProperty('--demo-width', String(scene.maxX - scene.minX))
  center.style.setProperty('--demo-height', String(scene.maxY - scene.minY))
  center.style.setProperty('--left-px', String(leftCluster.maxX - scene.minX))
  center.style.setProperty('--gap-px', String(rightCluster.minX - leftCluster.maxX))
  center.style.setProperty('--right-px', String(scene.maxX - rightCluster.minX))
  center.append(
    alignRow(left.controls.querySelector('h3') as HTMLElement, right.controls.querySelector('h3') as HTMLElement),
    frame,
    alignRow(left.controls, right.controls)
  )

  const layout = document.createElement('div')
  layout.className = 'home-row-layout'
  layout.append(
    createNote('home-row-note home-row-note-side', [
      'Hold the left Home Row key',
      'to activate the five',
      'left-hand modifier keys.'
    ]),
    center,
    createNote('home-row-note home-row-note-side', [
      'Hold the right Home Row key',
      'to activate the five',
      'right-hand modifier keys.'
    ])
  )

  const rule = document.createElement('hr')
  rule.className = 'home-row-rule'

  panel.append(
    head,
    layout,
    rule,
    createNote('home-row-note home-row-footer', [
      'Release the thumb key to restore the original home row. Available across all four layers.'
    ])
  )
  return panel
}
