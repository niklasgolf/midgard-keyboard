import type { KeyboardKeyData, KeyLabel, LabelPlacement } from './KeyboardKey.ts'
import { createDecemberBoards, type DecemberBoard } from './decemberLayers.ts'
import { systemIconIds, systemIcons } from './systemIcons.ts'

export type JanuaryBoard = DecemberBoard

type Assignment = {
  primary: string
  primarySize?: number
  primaryPlacement?: LabelPlacement
  primaryClassName?: string
  secondary?: KeyLabel[]
  variant?: KeyboardKeyData['variant']
  className?: string
  ariaLabel?: string
  note?: string
  icon?: KeyboardKeyData['icon']
}

const assignmentFields = [
  'primary',
  'primarySize',
  'primaryPlacement',
  'primaryClassName',
  'secondary',
  'variant',
  'className',
  'ariaLabel',
  'note',
  'icon'
] as const

function snapshot(key: KeyboardKeyData): Assignment {
  return {
    primary: key.primary,
    primarySize: key.primarySize,
    primaryPlacement: key.primaryPlacement,
    primaryClassName: key.primaryClassName,
    secondary: key.secondary ? structuredClone(key.secondary) : undefined,
    variant: key.variant,
    className: key.className,
    ariaLabel: key.ariaLabel,
    note: key.note,
    icon: key.icon
  }
}

function applyAssignment(key: KeyboardKeyData, assignment: Assignment): void {
  for (const field of assignmentFields) {
    const value = assignment[field]
    if (value === undefined) delete key[field]
    else key[field] = structuredClone(value) as never
  }
}

function board(boards: JanuaryBoard[], id: string): JanuaryBoard {
  const found = boards.find((item) => item.layout.id === id)
  if (!found) throw new Error(`Missing January board: ${id}`)
  return found
}

function keyOf(layer: JanuaryBoard, id: string): KeyboardKeyData {
  const found = layer.layout.keys.find((item) => item.id === id)
  if (!found) throw new Error(`Missing January key: ${id}`)
  return found
}

export function createJanuaryBoards(): JanuaryBoard[] {
  const boards = structuredClone(createDecemberBoards())
  swapLayer2AAmpersandAndBackslash(boards)
  swapLayer2ACaretAndTilde(boards)
  placeLayer2BMouseButtons(boards)
  clearLayer2BTopRow(boards)
  exchangeLayer2AAndLayer1BTopRows(boards)
  return arrangeJanuaryPanels(boards)
}

const januaryPanelOrder = ['midgard-1a', 'midgard-2a', 'midgard-1b', 'midgard-2b']

function arrangeJanuaryPanels(boards: JanuaryBoard[]): JanuaryBoard[] {
  if (boards.length !== januaryPanelOrder.length) {
    throw new Error('January edition does not have four keyboard panels')
  }
  return januaryPanelOrder.map((id) => board(boards, id))
}

function swapLayer2AAmpersandAndBackslash(boards: JanuaryBoard[]): void {
  const layer = board(boards, 'midgard-2a')
  const key = (id: string): KeyboardKeyData => keyOf(layer, id)
  const blue = (item: KeyboardKeyData, symbol: string, point: number): boolean =>
    item.primary === symbol &&
    item.primary.codePointAt(0) === point &&
    item.className === 'key-blue' &&
    item.primaryClassName === 'key-home'

  const backslash = key('rh-c4-r4')
  const bar = key('rh-c3-r4')
  const ampersand = key('rh-c2-r4')
  if (key('rh-c4-r3').primary !== 'space' || !blue(backslash, '\\', 0x5c)) {
    throw new Error('January Layer 2A backslash is not the left key of the blue bottom row')
  }
  if (!blue(bar, '|', 0x7c) || bar.x <= backslash.x || bar.x >= ampersand.x) {
    throw new Error('January Layer 2A vertical bar is not between backslash and ampersand')
  }
  if (!blue(ampersand, '&', 0x26)) {
    throw new Error('January Layer 2A ampersand is not the right key of the blue bottom row')
  }

  const barBefore = snapshot(bar)
  const left = snapshot(backslash)
  const right = snapshot(ampersand)
  applyAssignment(backslash, right)
  applyAssignment(ampersand, left)
  if (JSON.stringify(barBefore) !== JSON.stringify(snapshot(bar))) {
    throw new Error('January Layer 2A vertical bar changed')
  }
}

function swapLayer2ACaretAndTilde(boards: JanuaryBoard[]): void {
  const layer = board(boards, 'midgard-2a')
  const key = (id: string): KeyboardKeyData => keyOf(layer, id)
  const blue = (item: KeyboardKeyData, symbol: string, point: number): boolean =>
    item.primary === symbol &&
    item.primary.codePointAt(0) === point &&
    item.className === 'key-blue' &&
    item.primaryClassName === 'key-home'

  const caret = key('lh-c2-r4')
  const tilde = key('lh-c3-r4')
  const percent = key('lh-c4-r4')
  if (key('lh-c2-r3').primary !== '1' || !blue(caret, '^', 0x5e)) {
    throw new Error('January Layer 2A caret is not the left key of the blue bottom row')
  }
  if (!blue(tilde, '~', 0x7e) || tilde.x <= caret.x || tilde.x >= percent.x) {
    throw new Error('January Layer 2A tilde is not between caret and percent')
  }
  if (!blue(percent, '%', 0x25)) {
    throw new Error('January Layer 2A percent is not the right key of the blue bottom row')
  }

  const percentBefore = snapshot(percent)
  const left = snapshot(caret)
  const middle = snapshot(tilde)
  applyAssignment(caret, middle)
  applyAssignment(tilde, left)
  if (JSON.stringify(percentBefore) !== JSON.stringify(snapshot(percent))) {
    throw new Error('January Layer 2A percent key changed')
  }
}

function placeLayer2BMouseButtons(boards: JanuaryBoard[]): void {
  const layer = board(boards, 'midgard-2b')
  const reference = board(boards, 'midgard-2a')
  const key = (id: string): KeyboardKeyData => keyOf(layer, id)
  const directlyBelow = (lower: KeyboardKeyData, upper: KeyboardKeyData): boolean =>
    lower.x === upper.x &&
    lower.y > upper.y &&
    !layer.layout.keys.some((item) => item.x === upper.x && item.y > upper.y && item.y < lower.y)
  const pink = (item: KeyboardKeyData, symbol: string, point: number): boolean =>
    item.primary === symbol &&
    item.primary.codePointAt(0) === point &&
    item.className === 'key-pink' &&
    item.primaryClassName === 'key-home' &&
    !item.secondary?.length &&
    !item.icon
  const emptyPurple = (item: KeyboardKeyData): boolean =>
    item.primary === '' &&
    item.className === 'key-purple' &&
    !item.secondary?.length &&
    !item.primaryClassName &&
    !item.icon
  const shortcut = (item: KeyboardKeyData, letter: string): boolean =>
    item.primary === letter &&
    item.secondary?.length === 1 &&
    item.secondary[0]?.text === '⌘' &&
    item.className === 'key-blue key-shortcut'

  const green = keyOf(reference, 'lh-c0-r2')
  if (green.primary !== '-' || green.className !== 'key-green') {
    throw new Error('January Layer 2A hyphen is not the green punctuation reference')
  }

  const cut = key('lh-c2-r3')
  const copy = key('lh-c3-r3')
  const paste = key('lh-c4-r3')
  const dash = key('lh-c2-r4')
  const bullet = key('lh-c3-r4')
  const permille = key('lh-c4-r4')
  const column = [key('lh-c0-r0'), key('lh-c0-r1'), key('lh-c0-r2'), key('lh-c0-r3')]
  if (!shortcut(cut, 'X') || !shortcut(copy, 'C') || !shortcut(paste, 'V')) {
    throw new Error('January Layer 2B editing shortcuts are not Command X, C, and V')
  }
  if (!pink(dash, '—', 0x2014) || !directlyBelow(dash, cut)) {
    throw new Error('January Layer 2B em dash is not directly below Command X')
  }
  if (!pink(bullet, '•', 0x2022) || !directlyBelow(bullet, copy)) {
    throw new Error('January Layer 2B bullet is not directly below Command C')
  }
  if (!pink(permille, '‰', 0x2030) || !directlyBelow(permille, paste)) {
    throw new Error('January Layer 2B per mille sign is not directly below Command V')
  }
  if (!column.every(emptyPurple) || !(column[0].y < column[1].y && column[1].y < column[2].y && column[2].y < column[3].y)) {
    throw new Error('January Layer 2B outer column is not four empty purple keys')
  }
  if (column[0].x !== column[3].x) throw new Error('January Layer 2B outer column is not vertical')

  const characters = [snapshot(dash), snapshot(bullet), snapshot(permille)].map((item) => {
    item.className = green.className
    return item
  })
  const shortcuts = [cut, copy, paste].map(snapshot)
  const top = snapshot(column[0])
  for (const [index, item] of characters.entries()) applyAssignment(column[index + 1], item)

  const mice: [KeyboardKeyData, string, string][] = [
    [dash, '3', 'Mouse 3, middle mouse button'],
    [bullet, '2', 'Mouse 2, right mouse button'],
    [permille, '1', 'Mouse 1, left mouse button']
  ]
  for (const [item, number, label] of mice) {
    applyAssignment(item, {
      primary: number,
      primarySize: 27,
      primaryPlacement: 'bottom',
      primaryClassName: 'key-home',
      secondary: [{ text: 'mouse', placement: 'top', size: 12, className: 'key-mouse-word' }],
      className: 'key-pink key-mouse',
      ariaLabel: label
    })
  }

  if (JSON.stringify(shortcuts) !== JSON.stringify([cut, copy, paste].map(snapshot))) {
    throw new Error('January Layer 2B editing shortcuts changed')
  }
  if (JSON.stringify(top) !== JSON.stringify(snapshot(column[0]))) {
    throw new Error('January Layer 2B top outer key changed')
  }
}

const topRowIds = [
  'lh-c0-r0',
  'lh-c1-r0',
  'lh-c2-r0',
  'lh-c3-r0',
  'lh-c4-r0',
  'lh-c5-r0',
  'rh-c5-r0',
  'rh-c4-r0',
  'rh-c3-r0',
  'rh-c2-r0',
  'rh-c1-r0',
  'rh-c0-r0'
]

function clearLayer2BTopRow(boards: JanuaryBoard[]): void {
  const layer = board(boards, 'midgard-2b')
  const key = (id: string): KeyboardKeyData => keyOf(layer, id)
  const named = (item: KeyboardKeyData, name: string, glyph: string): boolean =>
    item.primary === name &&
    item.secondary?.length === 1 &&
    item.secondary[0]?.text === glyph &&
    item.className === 'key-yellow' &&
    item.primaryClassName === 'label-tight'
  const combined = (item: KeyboardKeyData): boolean =>
    item.primary === '⌘\n⌥\n⌃' &&
    item.className === 'key-yellow' &&
    item.primaryClassName === 'key-mods' &&
    !item.secondary?.length
  const emptyPurple = (item: KeyboardKeyData): boolean =>
    item.primary === '' &&
    item.className === 'key-purple' &&
    !item.secondary?.length &&
    !item.primaryClassName &&
    !item.primarySize &&
    !item.icon &&
    !item.variant

  const row = topRowIds.map(key)
  if (!emptyPurple(row[0]) || !emptyPurple(row[11])) {
    throw new Error('January Layer 2B outer top keys are not empty purple')
  }
  if (
    !named(row[1], 'shift', '↑') ||
    !named(row[2], 'control', '⌃') ||
    !named(row[3], 'option', '⌥') ||
    !named(row[4], 'command', '⌘') ||
    !combined(row[5])
  ) {
    throw new Error('January Layer 2B left top row is not the modifier row')
  }
  if (
    !combined(row[6]) ||
    !named(row[7], 'command', '⌘') ||
    !named(row[8], 'option', '⌥') ||
    !named(row[9], 'control', '⌃') ||
    !named(row[10], 'shift', '↑')
  ) {
    throw new Error('January Layer 2B right top row is not the modifier row')
  }

  const geometry = row.map((item) => ({
    id: item.id,
    x: item.x,
    y: item.y,
    width: item.width,
    height: item.height,
    rotation: item.rotation
  }))
  const preserved = layer.layout.keys
    .filter((item) => !topRowIds.includes(item.id))
    .map((item) => structuredClone(item))

  for (const item of row) applyAssignment(item, { primary: '', className: 'key-purple' })

  if (!row.every(emptyPurple)) throw new Error('January Layer 2B top row is not twelve empty purple keys')
  const geometryAfter = row.map((item) => ({
    id: item.id,
    x: item.x,
    y: item.y,
    width: item.width,
    height: item.height,
    rotation: item.rotation
  }))
  if (JSON.stringify(geometry) !== JSON.stringify(geometryAfter)) {
    throw new Error('January Layer 2B top row geometry changed')
  }
  const remaining = layer.layout.keys.filter((item) => !topRowIds.includes(item.id))
  if (JSON.stringify(preserved) !== JSON.stringify(remaining)) {
    throw new Error('January Layer 2B changed a key outside the top row')
  }
}

function exchangeLayer2AAndLayer1BTopRows(boards: JanuaryBoard[]): void {
  const layer2A = board(boards, 'midgard-2a')
  const layer1B = board(boards, 'midgard-1b')
  const rowOf = (layer: JanuaryBoard): KeyboardKeyData[] => topRowIds.map((id) => keyOf(layer, id))
  const purple = (item: KeyboardKeyData): boolean => item.className === 'key-purple'
  const emptyPurple = (item: KeyboardKeyData): boolean =>
    item.primary === '' &&
    purple(item) &&
    !item.secondary?.length &&
    !item.primaryClassName &&
    !item.primarySize &&
    !item.icon &&
    !item.variant
  const functionKey = (item: KeyboardKeyData, label: string): boolean =>
    item.primary === label &&
    item.primarySize === 18 &&
    item.primaryPlacement === 'center' &&
    item.primaryClassName === 'key-home key-fit' &&
    purple(item) &&
    !item.icon &&
    !item.secondary?.length
  const systemKey = (item: KeyboardKeyData, icon: (typeof systemIconIds)[number]): boolean =>
    item.primary === '' &&
    item.icon === icon &&
    item.ariaLabel === systemIcons[icon].label &&
    purple(item) &&
    !item.secondary?.length &&
    !item.primaryClassName

  const icons = rowOf(layer2A)
  const functions = rowOf(layer1B)
  const functionLabels = ['F13', 'F14', 'F15', 'F16', 'F17', 'F18', 'F19']
  if (systemIconIds.length !== topRowIds.length || !icons.every((item, index) => systemKey(item, systemIconIds[index]))) {
    throw new Error('January Layer 2A top row is not the twelve system icons')
  }
  if (!functionLabels.every((label, index) => functionKey(functions[index], label)) || !functions.slice(functionLabels.length).every(emptyPurple)) {
    throw new Error('January Layer 1B top row is not F13 through F19 and five empty purple keys')
  }

  const savedIcons = icons.map(snapshot)
  const savedFunctions = functions.map(snapshot)
  const seat = (item: KeyboardKeyData): string =>
    JSON.stringify({ id: item.id, x: item.x, y: item.y, width: item.width, height: item.height, rotation: item.rotation })
  const seats = [...icons, ...functions].map(seat)
  const preserved = [layer2A, layer1B].map((layer) =>
    layer.layout.keys.filter((item) => !topRowIds.includes(item.id)).map((item) => structuredClone(item))
  )

  topRowIds.forEach((id, index) => {
    applyAssignment(keyOf(layer2A, id), savedFunctions[index])
    applyAssignment(keyOf(layer1B, id), savedIcons[index])
  })

  const movedIcons = rowOf(layer1B).map(snapshot)
  const movedFunctions = rowOf(layer2A).map(snapshot)
  if (JSON.stringify(movedIcons) !== JSON.stringify(savedIcons) || JSON.stringify(movedFunctions) !== JSON.stringify(savedFunctions)) {
    throw new Error('January top-row exchange did not move the complete assignments')
  }
  if (![...rowOf(layer2A), ...rowOf(layer1B)].every(purple)) {
    throw new Error('January exchanged top-row keys are not purple')
  }
  if (JSON.stringify([...rowOf(layer2A), ...rowOf(layer1B)].map(seat)) !== JSON.stringify(seats)) {
    throw new Error('January top-row exchange changed key geometry')
  }
  const remaining = [layer2A, layer1B].map((layer) =>
    layer.layout.keys.filter((item) => !topRowIds.includes(item.id))
  )
  if (JSON.stringify(preserved) !== JSON.stringify(remaining)) {
    throw new Error('January top-row exchange changed a key outside the two top rows')
  }
}
