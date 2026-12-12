import type {
  CenterControlData,
  KeyLabel,
  KeyboardKeyData,
  KeyboardLayout
} from './KeyboardKey.ts'
import { systemIcons, type SystemIconId, type SystemIconShape } from './systemIcons.ts'

export type KeyboardPanelOptions = {
  compact?: boolean
}

export function createKeyboardPanel(
  title: string,
  layout: KeyboardLayout,
  description = 'Colemak QBZHMK - ARST NEIO',
  options: KeyboardPanelOptions = {}
): HTMLElement {
  const panel = document.createElement('section')
  panel.className = options.compact ? 'panel panel-compact' : 'panel'
  panel.dataset.panel = layout.id

  const head = document.createElement('header')
  head.className = 'panel-head'

  const heading = document.createElement('h2')
  heading.textContent = title

  const meta = document.createElement('p')
  meta.className = 'panel-meta'
  meta.textContent = description

  head.append(heading, meta)

  const scaler = document.createElement('div')
  scaler.className = 'keyboard-scale'
  const frame = document.createElement('div')
  frame.className = 'keyboard-frame'
  frame.append(createKeyboard(layout))
  scaler.append(frame)

  const scroller = document.createElement('div')
  scroller.className = 'panel-scroll'
  scroller.append(scaler)

  panel.append(head, scroller)
  return panel
}

export function createKeyboard(layout: KeyboardLayout): HTMLElement {
  const board = document.createElement('div')
  board.className = 'keyboard'
  board.dataset.layout = layout.id
  board.style.width = `${layout.width}px`
  board.style.height = `${layout.height}px`
  board.setAttribute('role', 'group')
  board.setAttribute('aria-label', `${layout.title.kicker}, ${layout.title.layer}`)

  board.append(createKeyboardTitle(layout))

  for (const control of layout.controls) {
    board.append(createControl(control))
  }

  layout.keys.forEach((key, index) => {
    board.append(createKey(key, index))
  })

  return board
}

function createKeyboardTitle(layout: KeyboardLayout): HTMLElement {
  const title = document.createElement('div')
  title.className = 'keyboard-title'

  const kicker = document.createElement('p')
  kicker.className = 'keyboard-title-kicker'
  kicker.textContent = layout.title.kicker

  title.append(kicker)

  if (layout.id === 'midgard-2b' && layout.title.centerNote !== false) {
    const note = document.createElement('p')
    note.className = 'keyboard-title-note'
    note.append(
      document.createTextNode('Hold Tab or Return to activate Shift + Layer 2.'),
      document.createElement('br'),
      document.createTextNode('Quick access to å ä ö, Å Ä Ö, and arrow keys,'),
      document.createElement('br'),
      document.createTextNode('plus Home, PgUp, PgDn, and End.')
    )
    title.append(note)
  }

  return title
}

const homeKeyIds = new Set([
  'lh-c1-r2',
  'lh-c2-r2',
  'lh-c3-r2',
  'lh-c4-r2',
  'rh-c4-r2',
  'rh-c3-r2',
  'rh-c2-r2',
  'rh-c1-r2'
])

export function renderKeyboardKey(key: KeyboardKeyData, index = 0): HTMLElement {
  return createKey(key, index)
}

function createKey(key: KeyboardKeyData, index: number): HTMLElement {
  const el = document.createElement('div')
  const classes = ['key']
  if (key.variant === 'accent') classes.push('key-accent')
  if (key.className) classes.push(key.className)
  const emptyPurple = key.primary === '' && !key.icon && (key.className?.split(' ').includes('key-purple') ?? false)
  if (homeKeyIds.has(key.id) && !emptyPurple) classes.push('key-home')
  el.className = classes.join(' ')
  el.dataset.keyId = key.id
  if (key.note) el.dataset.note = key.note
  el.style.left = `${key.x}px`
  el.style.top = `${key.y}px`
  el.style.width = `${key.width}px`
  el.style.height = `${key.height}px`
  el.style.zIndex = String(index + 1)
  el.style.transformOrigin = '0 0'
  el.style.transform = `rotate(${key.rotation}deg)`
  el.setAttribute('aria-label', labelFor(key))
  if (key.note) el.title = key.note

  if (key.className?.includes('has-home')) {
    const house = document.createElement('span')
    house.className = 'glyph-home'
    house.setAttribute('aria-hidden', 'true')
    const roof = document.createElement('span')
    roof.className = 'glyph-home-roof'
    const walls = document.createElement('span')
    walls.className = 'glyph-home-walls'
    house.append(roof, walls)
    el.append(house)
  }

  if (key.icon) el.append(renderSystemIcon(key.icon))

  if (key.primary) {
    appendLabel(el, {
      text: key.primary,
      placement: key.primaryPlacement ?? (key.secondary?.length ? 'bottom' : 'center'),
      size: key.primarySize ?? 16,
      className: key.primaryClassName
    })
  }

  for (const secondary of key.secondary ?? []) {
    appendLabel(el, secondary)
  }

  return el
}

function appendLabel(parent: HTMLElement, label: KeyLabel): void {
  const span = document.createElement('span')
  span.className = label.className ? `key-label ${label.className}` : 'key-label'
  span.dataset.place = label.placement
  span.style.setProperty('--label-size', `${label.size}px`)
  if (label.offsetY) span.style.setProperty('--nudge', `${label.offsetY}px`)
  if (label.className?.split(' ').includes('key-mods')) {
    for (const glyph of label.text.replace(/\s+/g, '')) {
      const item = document.createElement('span')
      item.textContent = glyph
      span.append(item)
    }
  } else {
    span.textContent = label.text
  }
  parent.append(span)
}

const svgNamespace = 'http://www.w3.org/2000/svg'

function renderSystemIcon(id: SystemIconId): SVGSVGElement {
  const icon = systemIcons[id]
  const svg = document.createElementNS(svgNamespace, 'svg')
  svg.setAttribute('class', 'key-icon')
  svg.setAttribute('viewBox', '0 0 40 40')
  svg.setAttribute('aria-hidden', 'true')
  const title = document.createElementNS(svgNamespace, 'title')
  title.textContent = icon.label
  svg.append(title)
  for (const shape of icon.shapes) svg.append(renderIconShape(shape))
  return svg
}

function renderIconShape(shape: SystemIconShape): SVGElement {
  const el = document.createElementNS(svgNamespace, shape.type)
  el.setAttribute('fill', shape.fill ?? 'none')
  if (shape.stroke) {
    el.setAttribute('stroke', shape.stroke)
    el.setAttribute('stroke-width', String(shape.strokeWidth ?? 2))
    el.setAttribute('stroke-linecap', 'round')
    el.setAttribute('stroke-linejoin', 'round')
  }
  if (shape.type === 'circle') {
    el.setAttribute('cx', String(shape.cx))
    el.setAttribute('cy', String(shape.cy))
    el.setAttribute('r', String(shape.r))
  } else if (shape.type === 'line') {
    el.setAttribute('x1', String(shape.x1))
    el.setAttribute('y1', String(shape.y1))
    el.setAttribute('x2', String(shape.x2))
    el.setAttribute('y2', String(shape.y2))
  } else if (shape.type === 'rect') {
    el.setAttribute('x', String(shape.x))
    el.setAttribute('y', String(shape.y))
    el.setAttribute('width', String(shape.width))
    el.setAttribute('height', String(shape.height))
    if (shape.rx) el.setAttribute('rx', String(shape.rx))
  } else {
    el.setAttribute('d', shape.d)
  }
  return el
}

function labelFor(key: KeyboardKeyData): string {
  if (key.ariaLabel) return key.ariaLabel
  const parts = [...(key.secondary?.map((item) => item.text) ?? []), key.primary].filter(Boolean)
  return parts.join(' ') || key.id
}

function createControl(control: CenterControlData): HTMLElement {
  const el = document.createElement('div')
  el.className = `control control-${control.kind}`
  el.dataset.controlId = control.id
  el.style.left = `${control.x}px`
  el.style.top = `${control.y}px`
  el.style.width = `${control.size}px`
  el.style.height = `${control.size}px`
  el.style.setProperty('--needle', `${control.needle}deg`)
  el.setAttribute('aria-hidden', 'true')

  const badge = document.createElement('div')
  badge.className = 'control-badge'
  const layers = document.createElement('span')
  layers.className = 'glyph-layers'
  const badgeText = document.createElement('span')
  badgeText.textContent = control.badge
  badge.append(layers, badgeText)

  const label = document.createElement('span')
  label.className = 'control-label'
  label.textContent = control.label

  const mouse = document.createElement('span')
  mouse.className = `mouse mouse-${control.kind}`

  const dial = document.createElement('span')
  dial.className = 'dial'

  el.append(badge, label, mouse, dial)
  return el
}
