import type { KeyboardKeyData } from './KeyboardKey.ts'
import { renderKeyboardKey } from './Keyboard.ts'

const keySize = 65
const columnPitch = 70
const pinkyDrop = 35
const thumbReach = 84
const thumbDrop = 76
const stagePad = 2
const stageHeight = 158

type ModifierSeat = {
  id: string
  letter: string
  glyph: string
  name: string
  x: number
  y: number
}

type ThumbSeat = {
  id: string
  x: number
  y: number
  rotation: number
}

type HandDefinition = {
  id: 'left' | 'right'
  heading: string
  holdLabel: string
  releaseLabel: string
  thumbLabel: string
  stageWidth: number
  seats: ModifierSeat[]
  thumb: ThumbSeat
}

type HandDemo = {
  definition: HandDefinition
  pointerId: number | null
  keyHeld: boolean
  latched: boolean
  letters: HTMLElement[]
  thumb: HTMLElement
  button: HTMLButtonElement
  status: HTMLParagraphElement
  root: HTMLElement
  endHold: ((event: PointerEvent) => void) | null
}

const leftHand: HandDefinition = {
  id: 'left',
  heading: 'Left hand',
  holdLabel: 'Hold left Home Row',
  releaseLabel: 'Release left Home Row',
  thumbLabel: 'Left Home Row thumb',
  stageWidth: 362,
  seats: [
    { id: 'lh-c1-r2', letter: 'a', glyph: '⌃', name: 'control', x: stagePad, y: stagePad + pinkyDrop },
    { id: 'lh-c2-r2', letter: 'r', glyph: '⌥', name: 'option', x: stagePad + columnPitch, y: stagePad },
    { id: 'lh-c3-r2', letter: 's', glyph: '⇧', name: 'shift', x: stagePad + columnPitch * 2, y: stagePad },
    { id: 'lh-c4-r2', letter: 't', glyph: '⌘', name: 'command', x: stagePad + columnPitch * 3, y: stagePad }
  ],
  thumb: {
    id: 'lh-thumb-layer',
    x: stagePad + columnPitch * 3 + thumbReach,
    y: stagePad + thumbDrop,
    rotation: 12.5
  }
}

const rightHand: HandDefinition = {
  id: 'right',
  heading: 'Right hand',
  holdLabel: 'Hold right Home Row',
  releaseLabel: 'Release right Home Row',
  thumbLabel: 'Right Home Row thumb',
  stageWidth: 364,
  seats: [
    { id: 'rh-c4-r2', letter: 'n', glyph: '⌘', name: 'command', x: stagePad + thumbReach, y: stagePad },
    { id: 'rh-c3-r2', letter: 'e', glyph: '⇧', name: 'shift', x: stagePad + thumbReach + columnPitch, y: stagePad },
    { id: 'rh-c2-r2', letter: 'i', glyph: '⌥', name: 'option', x: stagePad + thumbReach + columnPitch * 2, y: stagePad },
    { id: 'rh-c1-r2', letter: 'o', glyph: '⌃', name: 'control', x: stagePad + thumbReach + columnPitch * 3, y: stagePad + pinkyDrop }
  ],
  thumb: { id: 'rh-thumb-mod', x: stagePad, y: stagePad + thumbDrop, rotation: -12.5 }
}

function isActive(demo: HandDemo): boolean {
  return demo.pointerId !== null || demo.keyHeld || demo.latched
}

function letterKey(seat: ModifierSeat, active: boolean): KeyboardKeyData {
  const geometry = {
    id: seat.id,
    x: seat.x,
    y: seat.y,
    width: keySize,
    height: keySize,
    rotation: 0
  }
  if (!active) {
    return {
      ...geometry,
      primary: seat.letter,
      primarySize: 18,
      primaryClassName: 'key-home',
      className: 'key-blue',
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

function thumbKey(definition: HandDefinition): KeyboardKeyData {
  const thumb = definition.thumb
  return {
    id: thumb.id,
    x: thumb.x,
    y: thumb.y,
    width: keySize,
    height: keySize,
    rotation: thumb.rotation,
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
  demo.letters.forEach((letter, index) => {
    const next = renderKeyboardKey(letterKey(demo.definition.seats[index], active), index)
    letter.replaceWith(next)
    demo.letters[index] = next
  })
  demo.thumb.classList.toggle('is-active', active)
  demo.thumb.setAttribute('aria-pressed', String(active))
  demo.button.textContent = demo.latched ? demo.definition.releaseLabel : demo.definition.holdLabel
  demo.button.setAttribute('aria-pressed', String(demo.latched))
  demo.status.textContent = active ? 'Modifiers active' : 'Normal typing active'
  demo.status.classList.toggle('is-active', active)
  demo.root.dataset.state = active ? 'modifiers' : 'normal'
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

function createHandDemo(definition: HandDefinition): HandDemo {
  const root = document.createElement('section')
  root.className = 'home-row-hand'
  root.dataset.hand = definition.id
  root.dataset.state = 'normal'

  const heading = document.createElement('h3')
  heading.textContent = definition.heading

  const stage = document.createElement('div')
  stage.className = 'home-row-stage'
  stage.style.setProperty('--demo-width', String(definition.stageWidth))
  stage.style.setProperty('--demo-height', String(stageHeight))

  const frame = document.createElement('div')
  frame.className = 'home-row-frame'

  const board = document.createElement('div')
  board.className = 'home-row-board'
  const letters = definition.seats.map((seat, index) => {
    const key = renderKeyboardKey(letterKey(seat, false), index)
    board.append(key)
    return key
  })
  const thumb = renderKeyboardKey(thumbKey(definition), definition.seats.length)
  board.append(thumb)
  frame.append(board)
  stage.append(frame)

  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'home-row-toggle'
  button.textContent = definition.holdLabel
  button.setAttribute('aria-pressed', 'false')

  const status = document.createElement('p')
  status.className = 'home-row-status'
  status.textContent = 'Normal typing active'

  root.append(heading, stage, button, status)

  const demo: HandDemo = {
    definition,
    pointerId: null,
    keyHeld: false,
    latched: false,
    letters,
    thumb,
    button,
    status,
    root,
    endHold: null
  }
  bindThumb(demo)
  button.addEventListener('click', () => {
    demo.latched = !demo.latched
    paint(demo)
  })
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

export function createHomeRowModifiersPanel(): HTMLElement {
  const panel = document.createElement('section')
  panel.className = 'panel home-row-panel'
  panel.dataset.panel = 'home-row-modifiers'

  const head = document.createElement('header')
  head.className = 'panel-head'

  const heading = document.createElement('h2')
  heading.textContent = 'Home Row Modifiers'

  const meta = document.createElement('p')
  meta.className = 'panel-meta'
  meta.textContent = 'midGard · 2027 jan'

  head.append(heading, meta)

  const layout = document.createElement('div')
  layout.className = 'home-row-layout'
  layout.append(
    createNote('home-row-note home-row-note-side', [
      'Hold the left Home Row key',
      'to activate the four',
      'left-hand modifiers.'
    ]),
    createHandDemo(leftHand).root,
    createHandDemo(rightHand).root,
    createNote('home-row-note home-row-note-side', [
      'Hold the right Home Row key',
      'to activate the four',
      'right-hand modifiers.'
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
