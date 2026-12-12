import type { KeyboardKeyData, KeyLabel, LabelPlacement } from './KeyboardKey.ts'
import { midgardBoards } from './midgardLayers.ts'
import { systemIcons, type SystemIconId } from './systemIcons.ts'

export type MidgardBoard = (typeof midgardBoards)[number]
export type DecemberBoard = MidgardBoard & { description?: string }

type KeyAssignmentSnapshot = {
  primary: string
  primarySize?: number
  primaryPlacement?: LabelPlacement
  primaryClassName?: string
  secondary?: KeyLabel[]
  variant?: KeyboardKeyData['variant']
  className?: string
  ariaLabel?: string
  note?: string
  icon?: SystemIconId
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

function snapshot(key: KeyboardKeyData): KeyAssignmentSnapshot {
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

function applyAssignment(key: KeyboardKeyData, assignment: KeyAssignmentSnapshot): void {
  for (const field of assignmentFields) {
    const value = assignment[field]
    if (value === undefined) {
      delete key[field]
    } else {
      key[field] = value as never
    }
  }
}

function setSymbol(key: KeyboardKeyData, text: string, color: string): void {
  applyAssignment(key, {
    primary: text,
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: color,
    ariaLabel: text
  })
}

function applyOriginalColemak(board: DecemberBoard): void {
  const keys = new Map(board.layout.keys.map((key) => [key.id, key]))
  const key = (id: string): KeyboardKeyData => {
    const found = keys.get(id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const lower = board.layout.id === 'midgard-1a'
  const letter = (text: string): string => lower ? text.toLowerCase() : text

  const command = snapshot(key('lh-c1-r3'))
  const space = snapshot(key('rh-c4-r3'))

  const letters: Record<string, string> = {
    'lh-c1-r1': letter('Q'),
    'lh-c2-r1': letter('W'),
    'lh-c3-r1': letter('F'),
    'lh-c4-r1': letter('P'),
    'lh-c5-r1': letter('B'),
    'lh-c1-r2': letter('A'),
    'lh-c2-r2': letter('R'),
    'lh-c3-r2': letter('S'),
    'lh-c4-r2': letter('T'),
    'lh-c5-r2': letter('G'),
    'lh-c1-r3': letter('Z'),
    'lh-c2-r3': letter('X'),
    'lh-c3-r3': letter('C'),
    'lh-c4-r3': letter('D'),
    'lh-c5-r3': letter('V'),
    'rh-c5-r1': letter('J'),
    'rh-c4-r1': letter('L'),
    'rh-c3-r1': letter('U'),
    'rh-c2-r1': letter('Y'),
    'rh-c5-r2': letter('M'),
    'rh-c4-r2': letter('N'),
    'rh-c3-r2': letter('E'),
    'rh-c2-r2': letter('I'),
    'rh-c1-r2': letter('O'),
    'rh-c5-r3': letter('K'),
    'rh-c4-r3': letter('H')
  }

  for (const [id, text] of Object.entries(letters)) {
    setSymbol(key(id), text, 'key-blue')
  }

  setSymbol(key('rh-c1-r1'), lower ? ';' : ':', 'key-orange')
  setSymbol(key('rh-c3-r3'), ',', 'key-orange')
  setSymbol(key('rh-c2-r3'), '.', 'key-orange')
  setSymbol(key('rh-c1-r3'), '/', 'key-orange')
  applyAssignment(key('lh-c0-r1'), command)
  applyAssignment(key('rh-c0-r1'), space)
}

function swapKeys(left: KeyboardKeyData, right: KeyboardKeyData): void {
  const leftAssignment = snapshot(left)
  const rightAssignment = snapshot(right)
  applyAssignment(left, rightAssignment)
  applyAssignment(right, leftAssignment)
}

function swapSwedishLetters(board: DecemberBoard): void {
  const keys = new Map(board.layout.keys.map((key) => [key.id, key]))
  const key = (id: string): KeyboardKeyData => {
    const found = keys.get(id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  swapKeys(key('rh-c3-r0'), key('lh-c2-r4'))
  swapKeys(key('rh-c2-r0'), key('lh-c3-r4'))
  swapKeys(key('rh-c1-r0'), key('lh-c4-r4'))

  if (board.layout.id === 'midgard-1b') {
    const oWithStroke = key('lh-c4-r4')
    oWithStroke.primary = 'Ö'
    oWithStroke.ariaLabel = 'Ö'
  }
}

function swapDAndM(board: DecemberBoard): void {
  const keys = new Map(board.layout.keys.map((key) => [key.id, key]))
  const key = (id: string): KeyboardKeyData => {
    const found = keys.get(id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  swapKeys(key('lh-c4-r3'), key('rh-c3-r3'))
  swapKeys(key('rh-c5-r2'), key('rh-c2-r3'))
}

function swapVJKB(board: DecemberBoard): void {
  const keys = new Map(board.layout.keys.map((key) => [key.id, key]))
  const key = (id: string): KeyboardKeyData => {
    const found = keys.get(id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  swapKeys(key('lh-c5-r3'), key('lh-c4-r3'))
  swapKeys(key('rh-c5-r1'), key('rh-c2-r4'))
  swapKeys(key('rh-c5-r3'), key('rh-c3-r4'))
  swapKeys(key('lh-c5-r1'), key('rh-c4-r4'))
}

function swapGAndM(board: DecemberBoard): void {
  const keys = new Map(board.layout.keys.map((key) => [key.id, key]))
  const key = (id: string): KeyboardKeyData => {
    const found = keys.get(id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  swapKeys(key('lh-c5-r2'), key('rh-c1-r1'))
  swapKeys(key('rh-c2-r3'), key('rh-c1-r3'))
}

function swapHBackspaceAndReturn(board: DecemberBoard): void {
  const keys = new Map(board.layout.keys.map((key) => [key.id, key]))
  const key = (id: string): KeyboardKeyData => {
    const found = keys.get(id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  swapKeys(key('rh-c4-r3'), key('rh-c2-r3'))
  swapKeys(key('rh-c5-r2'), key('rh-c5-r1'))
  swapKeys(key('rh-c5-r3'), key('rh-thumb-mod'))
}

function swapSpaceTabAndEscape(board: DecemberBoard): void {
  const keys = new Map(board.layout.keys.map((key) => [key.id, key]))
  const key = (id: string): KeyboardKeyData => {
    const found = keys.get(id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  swapKeys(key('rh-c4-r3'), key('rh-c0-r1'))
  swapKeys(key('lh-c5-r2'), key('lh-thumb-layer'))
  swapKeys(key('lh-c5-r3'), key('rh-c3-r0'))
}

function swapSymbolsAndModifiers(board: DecemberBoard): void {
  const keys = new Map(board.layout.keys.map((key) => [key.id, key]))
  const key = (id: string): KeyboardKeyData => {
    const found = keys.get(id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  swapKeys(key('rh-c3-r0'), key('lh-c5-r1'))

  if (board.layout.id !== 'midgard-1a') return

  swapKeys(key('lh-c4-r0'), key('rh-c0-r2'))
  swapKeys(key('lh-c5-r0'), key('rh-c0-r3'))
  swapKeys(key('rh-c0-r1'), key('lh-c3-r0'))
  swapKeys(key('rh-c0-r0'), key('lh-c2-r0'))
}

function adjustLayer1BPunctuation(board: DecemberBoard, boards: DecemberBoard[]): void {
  if (board.layout.id !== 'midgard-1b') return
  const keys = new Map(board.layout.keys.map((key) => [key.id, key]))
  const key = (id: string): KeyboardKeyData => {
    const found = keys.get(id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  swapKeys(key('rh-c5-r1'), key('lh-thumb-layer'))

  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  const semicolon = layer2B?.layout.keys.find((item) => item.primary === ';')
  if (!semicolon) throw new Error('Missing December Layer 2B semicolon')
  applyAssignment(key('lh-c5-r1'), snapshot(semicolon))
}

function swapCrossLayerModifiers(boards: DecemberBoard[]): void {
  const layer1A = boards.find((item) => item.layout.id === 'midgard-1a')
  const layer1B = boards.find((item) => item.layout.id === 'midgard-1b')
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer1A || !layer1B || !layer2A) throw new Error('Missing December layer')

  const key = (board: DecemberBoard, id: string): KeyboardKeyData => {
    const found = board.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const exclamation = key(layer1A, 'rh-c4-r0')
  const question = key(layer1A, 'rh-c5-r0')
  const option = key(layer1B, 'rh-c0-r2')
  const control = key(layer1B, 'rh-c0-r3')
  const slash = key(layer1B, 'rh-c0-r1')
  if (exclamation.primary !== '!' || question.primary !== '?') {
    throw new Error('December Layer 1A punctuation is not in the expected seat')
  }
  if (option.primary !== 'option' || control.primary !== 'control') {
    throw new Error('December Layer 1B modifiers are not in the expected seat')
  }
  if (slash.primary !== '/') throw new Error('December Layer 1B slash is not in the expected seat')

  swapKeys(exclamation, option)
  swapKeys(question, control)

  const hyphen = layer2A.layout.keys.find((item) => item.primary === '-')
  if (!hyphen || hyphen.primary.codePointAt(0) !== 0x2d) {
    throw new Error('Missing December Layer 2A hyphen')
  }
  applyAssignment(slash, snapshot(hyphen))

  const emDash = key(layer1A, 'lh-c1-r0')
  const combinedModifier = key(layer1B, 'rh-c0-r0')
  if (emDash.primary !== '—' || emDash.primary.codePointAt(0) !== 0x2014) {
    throw new Error('December Layer 1A em dash is not in the expected seat')
  }
  if (combinedModifier.primary !== '⌘\n⌥\n⌃') {
    throw new Error('December Layer 1B combined modifier is not in the expected seat')
  }
  swapKeys(emDash, combinedModifier)
}

const outerRightColumn = ['rh-c0-r0', 'rh-c0-r1', 'rh-c0-r2', 'rh-c0-r3']

const outerRightSymbols: Record<string, string[]> = {
  'midgard-1a': ['´', '`', "'", '"'],
  'midgard-1b': ['—', '-', '!', '?']
}

function colorOuterRightColumn(boards: DecemberBoard[]): void {
  for (const board of boards) {
    const symbols = outerRightSymbols[board.layout.id]
    if (!symbols) continue
    outerRightColumn.forEach((id, index) => {
      const key = board.layout.keys.find((item) => item.id === id)
      if (!key || key.primary !== symbols[index]) {
        throw new Error(`December outer-column symbol is not in the expected seat: ${id}`)
      }
      key.className = 'key-orange'
    })
  }
}

function exchangeLayer1AOuterColumns(boards: DecemberBoard[]): void {
  const layer1A = boards.find((item) => item.layout.id === 'midgard-1a')
  if (!layer1A) throw new Error('Missing December Layer 1A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer1A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const pairs: [string, string, string, string][] = [
    ['lh-c0-r0', 'rh-c0-r0', '⌘\n⌥\n⌃', '´'],
    ['lh-c0-r1', 'rh-c0-r1', 'command', '`'],
    ['lh-c0-r2', 'rh-c0-r2', 'option', "'"],
    ['lh-c0-r3', 'rh-c0-r3', 'control', '"']
  ]

  for (const [leftId, rightId, modifier, symbol] of pairs) {
    const left = key(leftId)
    const right = key(rightId)
    if (left.primary !== modifier || right.primary !== symbol) {
      throw new Error(`December Layer 1A outer column is not in the expected seat: ${leftId}`)
    }
    swapKeys(left, right)
  }
}

function swapLayer1APeriodAndComma(boards: DecemberBoard[]): void {
  const layer1A = boards.find((item) => item.layout.id === 'midgard-1a')
  if (!layer1A) throw new Error('Missing December Layer 1A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer1A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const period = key('rh-c5-r1')
  const comma = key('lh-c5-r1')
  const option = key('rh-c0-r2')
  const control = key('rh-c0-r3')
  if (period.primary !== '.' || comma.primary !== ',') {
    throw new Error('December Layer 1A punctuation is not in the expected seat')
  }
  if (option.primary !== 'option' || control.primary !== 'control') {
    throw new Error('December Layer 1A outer modifiers are not in the expected seat')
  }

  swapKeys(period, option)
  swapKeys(comma, control)
}

function exchangeLayer1BOuterColumns(boards: DecemberBoard[]): void {
  const layer1B = boards.find((item) => item.layout.id === 'midgard-1b')
  if (!layer1B) throw new Error('Missing December Layer 1B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer1B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const pairs: [string, string, string, string][] = [
    ['lh-c0-r0', 'rh-c0-r0', '⌘\n⌥\n⌃', '—'],
    ['lh-c0-r1', 'rh-c0-r1', 'command', '-'],
    ['lh-c0-r2', 'rh-c0-r2', 'option', '!'],
    ['lh-c0-r3', 'rh-c0-r3', 'control', '?']
  ]

  for (const [leftId, rightId, modifier, symbol] of pairs) {
    const left = key(leftId)
    const right = key(rightId)
    if (left.primary !== modifier || right.primary !== symbol) {
      throw new Error(`December Layer 1B outer column is not in the expected seat: ${leftId}`)
    }
    if (symbol === '—' && right.primary.codePointAt(0) !== 0x2014) {
      throw new Error('December Layer 1B em dash is not U+2014')
    }
    if (symbol === '-' && right.primary.codePointAt(0) !== 0x2d) {
      throw new Error('December Layer 1B hyphen is not U+002D')
    }
    swapKeys(left, right)
  }
}

function swapLayer1BColonAndSemicolon(boards: DecemberBoard[]): void {
  const layer1B = boards.find((item) => item.layout.id === 'midgard-1b')
  if (!layer1B) throw new Error('Missing December Layer 1B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer1B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const colon = key('rh-c5-r1')
  const semicolon = key('lh-c5-r1')
  const option = key('rh-c0-r2')
  const control = key('rh-c0-r3')
  if (colon.primary !== ':' || semicolon.primary !== ';') {
    throw new Error('December Layer 1B punctuation is not in the expected seat')
  }
  if (option.primary !== 'option' || control.primary !== 'control') {
    throw new Error('December Layer 1B outer modifiers are not in the expected seat')
  }

  swapKeys(colon, option)
  swapKeys(semicolon, control)
}

function swapCommandsWithDashAndUnderscore(boards: DecemberBoard[]): void {
  const layer1A = boards.find((item) => item.layout.id === 'midgard-1a')
  const layer1B = boards.find((item) => item.layout.id === 'midgard-1b')
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer1A || !layer1B || !layer2B) throw new Error('Missing December layer')

  const key = (board: DecemberBoard, id: string): KeyboardKeyData => {
    const found = board.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const hyphen = key(layer1B, 'lh-c0-r1')
  const commandOn1A = key(layer1A, 'rh-c0-r1')
  if (hyphen.primary !== '-' || hyphen.primary.codePointAt(0) !== 0x2d) {
    throw new Error('December Layer 1B hyphen is not in the expected seat')
  }
  if (commandOn1A.primary !== 'command') {
    throw new Error('December Layer 1A command is not in the expected seat')
  }
  swapKeys(hyphen, commandOn1A)

  const underscores = layer2B.layout.keys.filter((item) => item.primary === '_')
  const underscore = underscores[0]
  const commandOn1B = key(layer1B, 'rh-c0-r1')
  if (underscores.length !== 1 || !underscore || underscore.primary.codePointAt(0) !== 0x5f) {
    throw new Error('December Layer 2B underscore is not in the expected seat')
  }
  if (commandOn1B.primary !== 'command') {
    throw new Error('December Layer 1B command is not in the expected seat')
  }
  swapKeys(underscore, commandOn1B)
}

function swapQuoteAndExclamation(boards: DecemberBoard[]): void {
  const layer1A = boards.find((item) => item.layout.id === 'midgard-1a')
  const layer1B = boards.find((item) => item.layout.id === 'midgard-1b')
  if (!layer1A || !layer1B) throw new Error('Missing December layer')

  const key = (board: DecemberBoard, id: string): KeyboardKeyData => {
    const found = board.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const quote = key(layer1A, 'lh-c0-r3')
  const exclamation = key(layer1B, 'lh-c0-r2')
  if (quote.primary !== '"' || exclamation.primary !== '!') {
    throw new Error('December quotation mark or exclamation mark is not in the expected seat')
  }
  swapKeys(quote, exclamation)
}

function replaceLayer1AOperators(boards: DecemberBoard[]): void {
  const layer1A = boards.find((item) => item.layout.id === 'midgard-1a')
  if (!layer1A) throw new Error('Missing December Layer 1A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer1A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const control = key('lh-c5-r1')
  const option = key('rh-c5-r1')
  if (control.primary !== 'control' || option.primary !== 'option') {
    throw new Error('December Layer 1A operator seats are not the expected modifiers')
  }
  setSymbol(control, '=', 'key-green')
  setSymbol(option, '+', 'key-green')
}

function replaceLayer1BOperators(boards: DecemberBoard[]): void {
  const layer1B = boards.find((item) => item.layout.id === 'midgard-1b')
  if (!layer1B) throw new Error('Missing December Layer 1B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer1B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const control = key('lh-c5-r1')
  const option = key('rh-c5-r1')
  if (control.primary !== 'control' || option.primary !== 'option') {
    throw new Error('December Layer 1B operator seats are not the expected modifiers')
  }
  setSymbol(control, '=', 'key-green')
  setSymbol(option, '+', 'key-green')
}

function swapAcuteAndCommand(boards: DecemberBoard[]): void {
  const layer1A = boards.find((item) => item.layout.id === 'midgard-1a')
  const layer1B = boards.find((item) => item.layout.id === 'midgard-1b')
  if (!layer1A || !layer1B) throw new Error('Missing December layer')

  const key = (board: DecemberBoard, id: string): KeyboardKeyData => {
    const found = board.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const acute = key(layer1A, 'lh-c0-r0')
  const command = key(layer1B, 'lh-c0-r1')
  if (acute.primary !== '´' || acute.primary.codePointAt(0) !== 0xb4) {
    throw new Error('December Layer 1A acute accent is not in the expected seat')
  }
  if (command.primary !== 'command') {
    throw new Error('December Layer 1B command is not in the expected seat')
  }
  swapKeys(acute, command)
}

function moveFunctionKeysToLayer1A(boards: DecemberBoard[]): void {
  const layer1A = boards.find((item) => item.layout.id === 'midgard-1a')
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer1A || !layer2B) throw new Error('Missing December layer')

  const key = (board: DecemberBoard, id: string): KeyboardKeyData => {
    const found = board.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const pairs: [string, string, string, string][] = [
    ['lh-c0-r0', 'lh-c0-r1', 'command', 'F1'],
    ['lh-c1-r0', 'lh-c1-r0', '⌘\n⌥\n⌃', 'F2'],
    ['lh-c2-r0', 'lh-c2-r0', '⌘\n⌥\n⌃', 'F3'],
    ['lh-c3-r0', 'lh-c3-r0', '/', 'F4'],
    ['lh-c4-r0', 'lh-c4-r0', 'option', 'F5'],
    ['lh-c5-r0', 'lh-c5-r0', 'control', 'F6'],
    ['rh-c5-r0', 'rh-c5-r0', 'control', 'F7'],
    ['rh-c4-r0', 'rh-c4-r0', 'option', 'F8'],
    ['rh-c3-r0', 'rh-c3-r0', '←', 'F9'],
    ['rh-c2-r0', 'rh-c2-r0', '↑', 'F10'],
    ['rh-c1-r0', 'rh-c1-r0', '↓', 'F11'],
    ['rh-c0-r0', 'rh-c0-r1', '⌘\n⌥\n⌃', 'F12']
  ]

  for (const [seat1A, seat2B, displaced, label] of pairs) {
    const from1A = key(layer1A, seat1A)
    const from2B = key(layer2B, seat2B)
    if (from1A.primary !== displaced || from2B.primary !== label) {
      throw new Error(`December function key is not in the expected seat: ${label}`)
    }
    swapKeys(from1A, from2B)
  }
}

function swapLayer2AControls(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const six = key('lh-c4-r2')
  const equals = key('lh-c5-r2')
  const tab = key('lh-thumb-layer')
  if (six.primary !== '6' || equals.primary !== '=') {
    throw new Error('December Layer 2A equals is not directly to the right of 6')
  }
  if (tab.primary !== 'tab') throw new Error('December Layer 2A tab is not in the expected seat')
  swapKeys(equals, tab)

  const parenthesis = key('rh-c4-r2')
  const period = key('rh-c5-r2')
  const backspace = key('rh-c2-r4')
  if (parenthesis.primary !== '(' || period.primary !== '•') {
    throw new Error('December Layer 2A period is not directly to the left of (')
  }
  if (backspace.primary !== 'backspace') {
    throw new Error('December Layer 2A backspace is not in the expected seat')
  }
  swapKeys(period, backspace)

  const three = key('lh-c4-r3')
  const hyphen = key('lh-c5-r3')
  const escape = key('lh-c2-r4')
  if (three.primary !== '3' || hyphen.primary !== '-' || hyphen.primary.codePointAt(0) !== 0x2d) {
    throw new Error('December Layer 2A hyphen is not directly to the right of 3')
  }
  if (escape.primary !== 'esc') throw new Error('December Layer 2A escape is not in the expected seat')
  swapKeys(hyphen, escape)

  const space = key('rh-c4-r3')
  const comma = key('rh-c5-r3')
  const returnKey = key('rh-thumb-mod')
  if (space.primary !== 'space' || comma.primary !== ',') {
    throw new Error('December Layer 2A comma is not directly to the left of space')
  }
  if (returnKey.primary !== 'return') {
    throw new Error('December Layer 2A return is not in the expected seat')
  }
  swapKeys(comma, returnKey)
}

function swapLayer2BControls(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const rightArrow = key('lh-c4-r2')
  const empty = key('lh-c5-r2')
  const tab = key('lh-thumb-layer')
  if (rightArrow.primary !== '→' || empty.primary !== '' || !empty.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2B empty key is not directly to the right of →')
  }
  if (tab.primary !== 'tab') throw new Error('December Layer 2B tab is not in the expected seat')
  swapKeys(empty, tab)

  const paste = key('lh-c4-r3')
  const command = key('lh-c5-r3')
  const escape = key('lh-c2-r4')
  if (paste.primary !== 'V' || command.primary !== 'command') {
    throw new Error('December Layer 2B command is not directly to the right of the V shortcut')
  }
  if (escape.primary !== 'esc') throw new Error('December Layer 2B escape is not in the expected seat')
  swapKeys(command, escape)

  const colon = key('rh-c5-r2')
  const backspace = key('rh-c2-r4')
  if (colon.primary !== ':') throw new Error('December Layer 2B colon is not in the expected seat')
  if (backspace.primary !== 'backspace') {
    throw new Error('December Layer 2B backspace is not in the expected seat')
  }
  swapKeys(colon, backspace)

  const semicolon = key('rh-c5-r3')
  const returnKey = key('rh-thumb-mod')
  if (semicolon.primary !== ';') throw new Error('December Layer 2B semicolon is not in the expected seat')
  if (returnKey.primary !== 'return') throw new Error('December Layer 2B return is not in the expected seat')
  swapKeys(semicolon, returnKey)
}

function replaceLayer2BOperators(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const equals = key('lh-c5-r1')
  const tab = key('lh-c5-r2')
  if (tab.primary !== 'tab' || equals.primary !== '' || !equals.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2B empty key is not directly above Tab')
  }

  const plus = key('rh-c5-r1')
  const backspace = key('rh-c5-r2')
  if (backspace.primary !== 'backspace' || plus.primary !== '' || !plus.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2B empty key is not directly above Backspace')
  }

  setSymbol(equals, '=', 'key-green')
  setSymbol(plus, '+', 'key-green')
}

function swapLayer2AAtAndPermille(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const at = key('rh-c5-r1')
  const permille = key('rh-c1-r0')
  if (at.primary !== '@' || !at.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2A at sign is not in the expected seat')
  }
  if (permille.primary !== '‰' || permille.primary.codePointAt(0) !== 0x2030 || !permille.className?.split(' ').includes('key-pink')) {
    throw new Error('December Layer 2A per mille sign is not in the expected seat')
  }
  swapKeys(at, permille)
}

function swapLayer2APermilleAndModifier(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const question = key('rh-c5-r0')
  const permille = key('rh-c5-r1')
  const modifier = key('rh-c0-r0')
  if (question.primary !== '?') {
    throw new Error('December Layer 2A question mark is not in the expected seat')
  }
  if (permille.primary !== '‰' || permille.primary.codePointAt(0) !== 0x2030 || !permille.className?.split(' ').includes('key-pink')) {
    throw new Error('December Layer 2A per mille sign is not directly below the question mark')
  }
  if (modifier.primary !== '⌘\n⌥\n⌃' || !modifier.className?.split(' ').includes('key-yellow')) {
    throw new Error('December Layer 2A combined modifier is not in the upper-right corner')
  }
  swapKeys(permille, modifier)
}

function replaceLayer2AOperators(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const nine = key('lh-c4-r1')
  const equals = key('lh-c5-r1')
  if (nine.primary !== '9' || equals.primary !== '+' || !equals.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2A plus is not directly to the right of 9')
  }

  const parenthesis = key('rh-c4-r1')
  const plus = key('rh-c5-r1')
  if (parenthesis.primary !== ')' || plus.primary !== '⌘\n⌥\n⌃' || !plus.className?.split(' ').includes('key-yellow')) {
    throw new Error('December Layer 2A combined modifier is not directly to the left of )')
  }

  const rotatedEquals = key('lh-thumb-layer')
  if (rotatedEquals.primary !== '=' || !rotatedEquals.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2A rotated equals is not in the expected seat')
  }

  setSymbol(equals, '=', 'key-green')
  setSymbol(plus, '+', 'key-green')
}

function colorDecemberSpaceKeys(boards: DecemberBoard[]): void {
  for (const id of ['midgard-1a', 'midgard-1b', 'midgard-2a', 'midgard-2b']) {
    const board = boards.find((item) => item.layout.id === id)
    if (!board) throw new Error(`Missing December board: ${id}`)
    const spaces = board.layout.keys.filter((item) => item.primary === 'space')
    if (spaces.length !== 1) throw new Error(`December ${id} does not have one space key`)
    const classes = (spaces[0].className ?? '').split(' ').filter(Boolean)
    const color = classes.indexOf('key-orange')
    if (color === -1) throw new Error(`December ${id} space key is not orange`)
    classes[color] = 'key-green'
    spaces[0].className = classes.join(' ')
  }
}

function swapLayer2BArrows(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const left = key('lh-c1-r2')
  const up = key('lh-c2-r2')
  const down = key('lh-c3-r2')
  const right = key('lh-c4-r2')
  const blue = (item: KeyboardKeyData): boolean => item.className?.split(' ').includes('key-blue') ?? false
  if (left.primary !== '←' || up.primary !== '↑' || down.primary !== '↓' || right.primary !== '→' || !blue(left) || !blue(down)) {
    throw new Error('December Layer 2B blue arrows are not in the expected order')
  }
  swapKeys(left, down)
}

function swapLayer2BHomeAndPageDown(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const home = key('lh-c1-r1')
  const pageUp = key('lh-c2-r1')
  const pageDown = key('lh-c3-r1')
  const end = key('lh-c4-r1')
  const blue = (item: KeyboardKeyData): boolean => item.className?.split(' ').includes('key-blue') ?? false
  if (home.primary !== 'Home' || pageUp.primary !== 'PgUp' || pageDown.primary !== 'PgDn' || end.primary !== 'End' || !blue(home) || !blue(pageDown)) {
    throw new Error('December Layer 2B navigation keys are not in the expected order')
  }
  swapKeys(home, pageDown)
}

function colorDecemberLayerKeys(boards: DecemberBoard[]): void {
  const ids = ['lh-thumb-ctrl', 'rh-thumb-alt']
  for (const boardId of ['midgard-1a', 'midgard-1b', 'midgard-2a', 'midgard-2b']) {
    const board = boards.find((item) => item.layout.id === boardId)
    if (!board) throw new Error(`Missing December board: ${boardId}`)
    for (const id of ids) {
      const key = board.layout.keys.find((item) => item.id === id)
      if (!key || key.primary !== 'layer' || !key.className?.split(' ').includes('key-green')) {
        throw new Error(`December ${boardId} layer key ${id} is not green`)
      }
      const classes = key.className.split(' ').filter(Boolean)
      classes[classes.indexOf('key-green')] = 'key-pink'
      key.className = classes.join(' ')
    }
  }
}

function swapLayer2BUpAndDown(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const down = key('lh-c1-r2')
  const up = key('lh-c2-r2')
  const left = key('lh-c3-r2')
  const right = key('lh-c4-r2')
  const blue = (item: KeyboardKeyData): boolean => item.className?.split(' ').includes('key-blue') ?? false
  if (down.primary !== '↓' || up.primary !== '↑' || left.primary !== '←' || right.primary !== '→' || !blue(down) || !blue(up)) {
    throw new Error('December Layer 2B blue arrows are not in the expected order')
  }
  swapKeys(down, up)
}

function swapLayer2BPageKeys(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const pageDown = key('lh-c1-r1')
  const pageUp = key('lh-c2-r1')
  const home = key('lh-c3-r1')
  const end = key('lh-c4-r1')
  const blue = (item: KeyboardKeyData): boolean => item.className?.split(' ').includes('key-blue') ?? false
  if (pageDown.primary !== 'PgDn' || pageUp.primary !== 'PgUp' || home.primary !== 'Home' || end.primary !== 'End' || !blue(pageDown) || !blue(pageUp)) {
    throw new Error('December Layer 2B page keys are not in the expected order')
  }
  swapKeys(pageDown, pageUp)
}

function swapLayer2APercentAndPermille(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const permille = key('rh-c0-r0')
  const percent = key('rh-c0-r1')
  if (permille.primary !== '‰' || permille.primary.codePointAt(0) !== 0x2030 || !permille.className?.split(' ').includes('key-pink')) {
    throw new Error('December Layer 2A per mille sign is not in the upper-right corner')
  }
  if (percent.primary !== '%' || percent.primary.codePointAt(0) !== 0x25 || !percent.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2A percent sign is not directly below the per mille sign')
  }
  swapKeys(permille, percent)
}

function swapLayer2ASymbolsAndModifiers(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const yellow = (item: KeyboardKeyData, name: string, glyph: string): boolean =>
    item.primary === name &&
    item.secondary?.[0]?.text === glyph &&
    (item.className?.split(' ').includes('key-yellow') ?? false)

  const percent = key('rh-c0-r0')
  const command = key('lh-c1-r3')
  if (percent.primary !== '%' || percent.primary.codePointAt(0) !== 0x25 || !percent.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2A percent sign is not in the upper-right corner')
  }
  if (!yellow(command, 'command', '⌘')) {
    throw new Error('December Layer 2A command is not on the left-hand side')
  }
  swapKeys(percent, command)

  const slash = key('lh-c0-r1')
  const option = key('lh-c0-r2')
  if (slash.primary !== '/' || slash.primary.codePointAt(0) !== 0x2f || !slash.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2A slash is not in the outermost left column')
  }
  if (!yellow(option, 'option', '⌥')) {
    throw new Error('December Layer 2A option is not directly below the slash')
  }
  swapKeys(slash, option)

  const permille = key('rh-c0-r1')
  const control = key('lh-c0-r3')
  if (permille.primary !== '‰' || permille.primary.codePointAt(0) !== 0x2030 || !permille.className?.split(' ').includes('key-pink')) {
    throw new Error('December Layer 2A per mille sign is not on the right-hand side')
  }
  if (!yellow(control, 'control', '⌃')) {
    throw new Error('December Layer 2A control is not at the bottom of the outermost left column')
  }
  swapKeys(permille, control)
}

function swapLayer2AAtCaretAndModifiers(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const yellow = (item: KeyboardKeyData, name: string, glyph: string): boolean =>
    item.primary === name &&
    item.secondary?.[0]?.text === glyph &&
    (item.className?.split(' ').includes('key-yellow') ?? false)

  const bracket = key('rh-c1-r2')
  const at = key('rh-c1-r0')
  const command = key('rh-c1-r3')
  if (bracket.primary !== '[') throw new Error('December Layer 2A opening bracket is not in the expected seat')
  if (at.primary !== '@' || !at.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2A at sign is not in the expected seat')
  }
  if (!yellow(command, 'command', '⌘')) {
    throw new Error('December Layer 2A command is not directly below [')
  }
  swapKeys(at, command)

  const caret = key('rh-c3-r0')
  const option = key('lh-c0-r1')
  const slash = key('lh-c0-r2')
  if (caret.primary !== '^' || !caret.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2A caret is not in the right-hand top row')
  }
  if (slash.primary !== '/') throw new Error('December Layer 2A slash is not in the expected seat')
  if (!yellow(option, 'option', '⌥')) {
    throw new Error('December Layer 2A option is not directly above /')
  }
  swapKeys(caret, option)
}

function swapLayer2AAmpersandPipeAndBackslash(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const yellow = (item: KeyboardKeyData, name: string, glyph: string): boolean =>
    item.primary === name &&
    item.secondary?.[0]?.text === glyph &&
    (item.className?.split(' ').includes('key-yellow') ?? false)

  const at = key('rh-c1-r3')
  const ampersand = key('lh-c3-r0')
  const control = key('rh-c0-r3')
  if (at.primary !== '@') throw new Error('December Layer 2A at sign is not in the expected seat')
  if (ampersand.primary !== '&' || !ampersand.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2A ampersand is not in the expected seat')
  }
  if (!yellow(control, 'control', '⌃')) {
    throw new Error('December Layer 2A control is not directly to the right of @')
  }
  swapKeys(ampersand, control)

  const bracket = key('rh-c1-r2')
  const pipe = key('lh-c2-r0')
  const option = key('rh-c0-r2')
  if (bracket.primary !== '[') throw new Error('December Layer 2A opening bracket is not in the expected seat')
  if (pipe.primary !== '|' || !pipe.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2A pipe is not in the expected seat')
  }
  if (!yellow(option, 'option', '⌥')) {
    throw new Error('December Layer 2A option is not directly to the right of [')
  }
  swapKeys(pipe, option)

  const backslash = key('lh-c1-r0')
  const permille = key('lh-c0-r3')
  if (backslash.primary !== '\\' || backslash.primary.codePointAt(0) !== 0x5c || !backslash.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2A backslash is not in the left-hand top row')
  }
  if (permille.primary !== '‰' || permille.primary.codePointAt(0) !== 0x2030 || !permille.className?.split(' ').includes('key-pink')) {
    throw new Error('December Layer 2A per mille sign is not at the bottom of the outermost left column')
  }
  swapKeys(backslash, permille)
}

function swapLayer2AHyphenAndBullet(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const one = key('lh-c2-r3')
  const hyphen = key('lh-c2-r4')
  const control = key('rh-c0-r1')
  if (one.primary !== '1') throw new Error('December Layer 2A digit 1 is not in the expected seat')
  if (hyphen.primary !== '-' || hyphen.primary.codePointAt(0) !== 0x2d || !hyphen.className?.split(' ').includes('key-orange')) {
    throw new Error('December Layer 2A hyphen is not directly below 1')
  }
  if (control.primary !== 'control' || control.secondary?.[0]?.text !== '⌃' || !control.className?.split(' ').includes('key-yellow')) {
    throw new Error('December Layer 2A control is not in the outermost right column')
  }
  swapKeys(hyphen, control)

  const hash = key('rh-c2-r3')
  const bullet = key('rh-c2-r4')
  const caret = key('lh-c0-r1')
  const modifier = key('lh-c0-r0')
  if (hash.primary !== '#') throw new Error('December Layer 2A hash is not in the expected seat')
  if (bullet.primary !== '•' || bullet.primary.codePointAt(0) !== 0x2022 || !bullet.className?.split(' ').includes('key-orange')) {
    throw new Error('December Layer 2A bullet is not directly below #')
  }
  if (caret.primary !== '^') throw new Error('December Layer 2A caret is not in the expected seat')
  if (modifier.primary !== '⌘\n⌥\n⌃' || !modifier.className?.split(' ').includes('key-yellow')) {
    throw new Error('December Layer 2A combined modifier is not directly above ^')
  }
  swapKeys(bullet, modifier)
}

function colorDecemberPunctuation(boards: DecemberBoard[]): void {
  const groups: [string, string[]][] = [
    ['midgard-1a', ['-', '.', ',', '`', "'", '!']],
    ['midgard-1b', ['_', ':', ';', '´', '"', '?']]
  ]
  const points: Record<string, number> = {
    '-': 0x2d,
    '.': 0x2e,
    ',': 0x2c,
    '`': 0x60,
    "'": 0x27,
    '!': 0x21,
    '_': 0x5f,
    ':': 0x3a,
    ';': 0x3b,
    '´': 0xb4,
    '"': 0x22,
    '?': 0x3f
  }

  for (const [id, symbols] of groups) {
    const board = boards.find((item) => item.layout.id === id)
    if (!board) throw new Error(`Missing December board: ${id}`)
    for (const symbol of symbols) {
      const matches = board.layout.keys.filter((item) => item.primary === symbol && item.primary.codePointAt(0) === points[symbol])
      if (matches.length !== 1) throw new Error(`December ${id} does not have one ${symbol} key`)
      const classes = (matches[0].className ?? '').split(' ').filter(Boolean)
      const color = classes.indexOf('key-orange')
      if (color === -1) throw new Error(`December ${id} ${symbol} key is not orange`)
      classes[color] = 'key-green'
      matches[0].className = classes.join(' ')
    }
  }

  const layer1B = boards.find((item) => item.layout.id === 'midgard-1b')
  const emDash = layer1B?.layout.keys.filter((item) => item.primary.codePointAt(0) === 0x2014) ?? []
  if (emDash.length !== 1 || !emDash[0].className?.split(' ').includes('key-orange')) {
    throw new Error('December Layer 1B em dash is not orange')
  }
}

function colorDecemberSpaceAndOperators(boards: DecemberBoard[]): void {
  for (const id of ['midgard-1a', 'midgard-1b', 'midgard-2a', 'midgard-2b']) {
    const board = boards.find((item) => item.layout.id === id)
    if (!board) throw new Error(`Missing December board: ${id}`)
    for (const symbol of ['space', '+', '=']) {
      const matches = board.layout.keys.filter((item) => item.primary === symbol && item.className?.split(' ').includes('key-green'))
      if (matches.length !== 1) throw new Error(`December ${id} does not have one green ${symbol} key`)
      const classes = (matches[0].className ?? '').split(' ').filter(Boolean)
      classes[classes.indexOf('key-green')] = 'key-orange'
      matches[0].className = classes.join(' ')
    }
  }

  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  const blueEquals = layer2A?.layout.keys.filter((item) => item.primary === '=' && item.className?.split(' ').includes('key-blue')) ?? []
  if (blueEquals.length !== 1) throw new Error('December Layer 2A blue equals key is missing')
}

function colorDecemberLayerKeysRed(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')
  const two = layer2A.layout.keys.find((item) => item.id === 'lh-c3-r3')
  const arrow = layer2A.layout.keys.find((item) => item.id === 'lh-c3-r4')
  if (two?.primary !== '2' || arrow?.primary !== '↑' || !arrow.className?.split(' ').includes('key-red')) {
    throw new Error('December Layer 2A red arrow is not directly below 2')
  }

  const ids = ['lh-thumb-ctrl', 'rh-thumb-alt']
  for (const boardId of ['midgard-1a', 'midgard-1b', 'midgard-2a', 'midgard-2b']) {
    const board = boards.find((item) => item.layout.id === boardId)
    if (!board) throw new Error(`Missing December board: ${boardId}`)
    for (const id of ids) {
      const key = board.layout.keys.find((item) => item.id === id)
      if (!key || key.primary !== 'layer' || !key.className?.split(' ').includes('key-pink')) {
        throw new Error(`December ${boardId} layer key ${id} is not pink`)
      }
      const classes = key.className.split(' ').filter(Boolean)
      classes[classes.indexOf('key-pink')] = 'key-red'
      key.className = classes.join(' ')
    }
  }

  const permille = boards.flatMap((board) => board.layout.keys).filter((item) => item.primary === '‰' && item.primary.codePointAt(0) === 0x2030)
  if (permille.length !== 1 || !permille[0].className?.split(' ').includes('key-pink')) {
    throw new Error('December per mille key is not pink')
  }
}

function colorDecemberLayer2ASymbols(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')

  const seats: [string, string, number, string][] = [
    ['lh-c0-r1', '^', 0x5e, 'key-blue'],
    ['lh-c0-r2', '/', 0x2f, 'key-blue'],
    ['lh-c0-r3', '\\', 0x5c, 'key-blue'],
    ['rh-c0-r1', '-', 0x2d, 'key-orange'],
    ['rh-c0-r2', '|', 0x7c, 'key-blue'],
    ['rh-c0-r3', '&', 0x26, 'key-blue']
  ]

  for (const [id, symbol, point, color] of seats) {
    const key = layer2A.layout.keys.find((item) => item.id === id)
    if (!key || key.primary !== symbol || key.primary.codePointAt(0) !== point || !key.className?.split(' ').includes(color)) {
      throw new Error(`December Layer 2A ${symbol} is not in the expected seat`)
    }
    const classes = key.className.split(' ').filter(Boolean)
    classes[classes.indexOf(color)] = 'key-green'
    key.className = classes.join(' ')
  }
}

function swapDecemberOperators(boards: DecemberBoard[]): void {
  for (const id of ['midgard-1a', 'midgard-1b', 'midgard-2a', 'midgard-2b']) {
    const board = boards.find((item) => item.layout.id === id)
    if (!board) throw new Error(`Missing December board: ${id}`)
    const key = (seat: string): KeyboardKeyData => {
      const found = board.layout.keys.find((item) => item.id === seat)
      if (!found) throw new Error(`Missing December key: ${seat}`)
      return found
    }

    const equals = key('lh-c5-r1')
    const plus = key('rh-c5-r1')
    const tab = key('lh-c5-r2')
    const backspace = key('rh-c5-r2')
    const orange = (item: KeyboardKeyData): boolean => item.className?.split(' ').includes('key-orange') ?? false
    if (tab.primary !== 'tab' || equals.primary !== '=' || !orange(equals)) {
      throw new Error(`December ${id} equals is not directly above Tab`)
    }
    if (backspace.primary !== 'backspace' || plus.primary !== '+' || !orange(plus)) {
      throw new Error(`December ${id} plus is not directly above Backspace`)
    }
    swapKeys(equals, plus)
  }

  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  const blueEquals = layer2A?.layout.keys.find((item) => item.id === 'lh-thumb-layer')
  if (blueEquals?.primary !== '=' || !blueEquals.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2A blue equals key is not in the expected seat')
  }
}

function swapDecemberShifts(boards: DecemberBoard[]): void {
  const layers: [string, string, string, string, string][] = [
    ['midgard-1a', ';', 'key-orange', '→', 'key-red'],
    ['midgard-1b', '.', 'key-orange', '→', 'key-red'],
    ['midgard-2a', '=', 'key-blue', ',', 'key-orange'],
    ['midgard-2b', '', 'key-blue', ';', 'key-orange']
  ]

  for (const [id, leftSymbol, leftColor, rightSymbol, rightColor] of layers) {
    const board = boards.find((item) => item.layout.id === id)
    if (!board) throw new Error(`Missing December board: ${id}`)
    const key = (seat: string): KeyboardKeyData => {
      const found = board.layout.keys.find((item) => item.id === seat)
      if (!found) throw new Error(`Missing December key: ${seat}`)
      return found
    }

    const escape = key('lh-c5-r3')
    const left = key('lh-thumb-layer')
    const leftShift = key('lh-thumb-shift')
    const returnKey = key('rh-c5-r3')
    const right = key('rh-thumb-mod')
    const rightShift = key('rh-thumb-space')
    const has = (item: KeyboardKeyData, color: string): boolean => item.className?.split(' ').includes(color) ?? false
    const isShift = (item: KeyboardKeyData): boolean =>
      item.primary === 'shift' && item.secondary?.[0]?.text === '↑' && has(item, 'key-yellow')

    if (escape.primary !== 'esc' || left.primary !== leftSymbol || !has(left, leftColor)) {
      throw new Error(`December ${id} left shift partner is not directly below Escape`)
    }
    if (id === 'midgard-2a' && left.primary.codePointAt(0) !== 0x3d) {
      throw new Error('December Layer 2A blue equals is not directly below Escape')
    }
    if (returnKey.primary !== 'return' || right.primary !== rightSymbol || !has(right, rightColor)) {
      throw new Error(`December ${id} right shift partner is not directly below Return`)
    }
    if (!isShift(leftShift) || !isShift(rightShift)) {
      throw new Error(`December ${id} shift keys are not in the expected seats`)
    }
    swapKeys(leftShift, left)
    swapKeys(rightShift, right)
  }
}

function replaceDecemberThumbKeys(boards: DecemberBoard[]): void {
  const layer1A = boards.find((item) => item.layout.id === 'midgard-1a')
  const donor = layer1A?.layout.keys.find((item) => item.primary === 'F1' && item.className?.split(' ').includes('key-purple') && item.primaryClassName?.split(' ').includes('key-fit'))
  if (!donor) throw new Error('Missing December F1 styling')

  const seats = ['lh-thumb-shift', 'lh-thumb-ctrl', 'rh-thumb-alt', 'rh-thumb-space']
  for (const id of ['midgard-1a', 'midgard-1b', 'midgard-2a', 'midgard-2b']) {
    const board = boards.find((item) => item.layout.id === id)
    if (!board) throw new Error(`Missing December board: ${id}`)
    const key = (seat: string): KeyboardKeyData => {
      const found = board.layout.keys.find((item) => item.id === seat)
      if (!found) throw new Error(`Missing December key: ${seat}`)
      return found
    }

    const leftShift = key('lh-thumb-layer')
    const rightShift = key('rh-thumb-mod')
    const isShift = (item: KeyboardKeyData): boolean =>
      item.primary === 'shift' &&
      item.secondary?.[0]?.text === '↑' &&
      (item.className?.split(' ').includes('key-yellow') ?? false)
    if (!isShift(leftShift) || !isShift(rightShift)) {
      throw new Error(`December ${id} shift keys are not outside the thumb row`)
    }
    if (key('lh-thumb-ctrl').primary !== 'layer' || key('rh-thumb-alt').primary !== 'layer') {
      throw new Error(`December ${id} layer keys are not between the shift keys`)
    }
    for (const seat of seats) applyAssignment(key(seat), snapshot(donor))
  }
}

function replaceDecemberLayerSelectors(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  const arrow = layer2A?.layout.keys.find((item) => item.id === 'lh-c3-r4')
  const two = layer2A?.layout.keys.find((item) => item.id === 'lh-c3-r3')
  if (two?.primary !== '2' || arrow?.primary !== '↑' || !arrow.className?.split(' ').includes('key-red')) {
    throw new Error('December Layer 2A red arrow is not directly below 2')
  }

  const seats: [string, string][] = [
    ['lh-thumb-shift', '1A'],
    ['lh-thumb-ctrl', '2A'],
    ['rh-thumb-alt', '2B'],
    ['rh-thumb-space', '1B']
  ]

  for (const id of ['midgard-1a', 'midgard-1b', 'midgard-2a', 'midgard-2b']) {
    const board = boards.find((item) => item.layout.id === id)
    if (!board) throw new Error(`Missing December board: ${id}`)
    const key = (seat: string): KeyboardKeyData => {
      const found = board.layout.keys.find((item) => item.id === seat)
      if (!found) throw new Error(`Missing December key: ${seat}`)
      return found
    }

    const isShift = (item: KeyboardKeyData): boolean =>
      item.primary === 'shift' &&
      item.secondary?.[0]?.text === '↑' &&
      (item.className?.split(' ').includes('key-yellow') ?? false)
    if (!isShift(key('lh-thumb-layer')) || !isShift(key('rh-thumb-mod'))) {
      throw new Error(`December ${id} shift keys are not outside the thumb row`)
    }

    for (const [seat] of seats) {
      const found = key(seat)
      if (found.primary !== 'F1' || !found.className?.split(' ').includes('key-purple')) {
        throw new Error(`December ${id} ${seat} is not an F1 placeholder`)
      }
    }

    for (const [seat, label] of seats) {
      applyAssignment(key(seat), {
        primary: label,
        primaryPlacement: 'center',
        primaryClassName: 'key-home key-fit',
        className: 'key-red',
        ariaLabel: label
      })
    }
  }
}

function arrangeLayer2BModifiers(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const yellow = (item: KeyboardKeyData): boolean => item.className?.split(' ').includes('key-yellow') ?? false
  const named = (item: KeyboardKeyData, name: string, glyph: string): boolean =>
    item.primary === name && item.secondary?.[0]?.text === glyph && yellow(item)
  const combined = (item: KeyboardKeyData): boolean => item.primary === '⌘\n⌥\n⌃' && yellow(item)

  if (key('lh-c2-r1').primary !== 'PgDn' || !combined(key('lh-c2-r0'))) {
    throw new Error('December Layer 2B combined modifier is not directly above PgDn')
  }
  if (key('lh-c3-r1').primary !== 'Home' || key('lh-c3-r0').primary !== '/') {
    throw new Error('December Layer 2B slash is not directly above Home')
  }
  if (key('lh-c4-r1').primary !== 'End' || !named(key('lh-c4-r0'), 'option', '⌥')) {
    throw new Error('December Layer 2B option is not directly above End')
  }
  if (key('lh-c5-r1').primary !== '+' || !named(key('lh-c5-r0'), 'control', '⌃')) {
    throw new Error('December Layer 2B control is not directly above +')
  }
  if (!named(key('lh-c0-r1'), 'command', '⌘')) {
    throw new Error('December Layer 2B left command is not in the expected seat')
  }

  if (key('rh-c5-r1').primary !== '=' || !named(key('rh-c5-r0'), 'control', '⌃')) {
    throw new Error('December Layer 2B control is not directly above =')
  }
  const commandBackspace = key('rh-c4-r1')
  if (commandBackspace.primary !== '⌫' || commandBackspace.secondary?.[0]?.text !== '⌘' || !named(key('rh-c4-r0'), 'option', '⌥')) {
    throw new Error('December Layer 2B option is not directly above Command Backspace')
  }
  if (key('rh-c3-r1').primary !== 'Å' || key('rh-c3-r0').primary !== '←') {
    throw new Error('December Layer 2B left arrow is not directly above Å')
  }
  if (key('rh-c2-r1').primary !== 'Ä' || key('rh-c2-r0').primary !== '↑') {
    throw new Error('December Layer 2B up arrow is not directly above Ä')
  }
  if (!combined(key('rh-c0-r0')) || !named(key('rh-c1-r3'), 'command', '⌘')) {
    throw new Error('December Layer 2B right modifiers are not in the expected seats')
  }

  swapKeys(key('lh-c2-r0'), key('lh-c5-r0'))
  swapKeys(key('lh-c3-r0'), key('lh-c4-r0'))
  swapKeys(key('lh-c4-r0'), key('lh-c0-r1'))
  swapKeys(key('rh-c5-r0'), key('rh-c2-r0'))
  swapKeys(key('rh-c5-r0'), key('rh-c0-r0'))
  swapKeys(key('rh-c4-r0'), key('rh-c1-r3'))
  swapKeys(key('rh-c3-r0'), key('rh-c1-r3'))
}

function replaceLayer2BOuterShifts(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const isShift = (item: KeyboardKeyData): boolean =>
    item.primary === 'shift' &&
    item.secondary?.[0]?.text === '↑' &&
    (item.className?.split(' ').includes('key-yellow') ?? false)

  const leftShift = key('lh-thumb-layer')
  const rightShift = key('rh-thumb-mod')
  if (!isShift(leftShift) || !isShift(rightShift)) {
    throw new Error('December Layer 2B shift keys are not below Escape and Return')
  }

  const abovePageUp = key('lh-c1-r0')
  if (key('lh-c1-r1').primary !== 'PgUp' || abovePageUp.primary !== '⌘\n⌥\n⌃') {
    throw new Error('December Layer 2B combined modifier is not directly above PgUp')
  }

  const aboveO = key('rh-c1-r0')
  if (key('rh-c1-r1').primary !== 'Ö' || aboveO.primary !== '↓' || !aboveO.className?.split(' ').includes('key-red')) {
    throw new Error('December Layer 2B down arrow is not directly above Ö')
  }

  applyAssignment(abovePageUp, snapshot(leftShift))
  applyAssignment(aboveO, snapshot(rightShift))
}

function replaceLayer2BOuterFunctionKeys(boards: DecemberBoard[]): void {
  const layer1A = boards.find((item) => item.layout.id === 'midgard-1a')
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer1A || !layer2B) throw new Error('Missing December layer')

  const donor = layer1A.layout.keys.find((item) => item.primary === 'F1' && item.className?.split(' ').includes('key-purple') && item.primaryClassName?.split(' ').includes('key-fit'))
  if (!donor) throw new Error('Missing December F1 styling')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const isShift = (item: KeyboardKeyData): boolean =>
    item.primary === 'shift' &&
    item.secondary?.[0]?.text === '↑' &&
    (item.className?.split(' ').includes('key-yellow') ?? false)

  const leftShift = key('lh-c1-r0')
  const rightShift = key('rh-c1-r0')
  const left = key('lh-c0-r0')
  const right = key('rh-c0-r0')
  if (!isShift(leftShift) || left.primary !== '⌘\n⌥\n⌃') {
    throw new Error('December Layer 2B combined modifier is not directly left of the top-row Shift')
  }
  if (!isShift(rightShift) || right.primary !== '↑' || !right.className?.split(' ').includes('key-red')) {
    throw new Error('December Layer 2B up arrow is not directly right of the top-row Shift')
  }

  applyAssignment(left, snapshot(donor))
  applyAssignment(right, snapshot(donor))
}

function preserveLayer2ASymbols(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2A || !layer2B) throw new Error('Missing December layer')

  const key = (board: DecemberBoard, id: string): KeyboardKeyData => {
    const found = board.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const colored = (item: KeyboardKeyData, color: string): boolean => item.className?.split(' ').includes(color) ?? false
  const shortcut = (item: KeyboardKeyData, letter: string): boolean =>
    item.primary === letter && item.secondary?.[0]?.text === '⌘'
  const command = (item: KeyboardKeyData): boolean =>
    item.primary === 'command' && item.secondary?.[0]?.text === '⌘' && colored(item, 'key-yellow')

  const permille = key(layer2A, 'lh-c1-r0')
  const commandBelowCut = key(layer2B, 'lh-c2-r4')
  if (permille.primary !== '‰' || permille.primary.codePointAt(0) !== 0x2030 || !colored(permille, 'key-pink')) {
    throw new Error('December Layer 2A per mille sign is not in the expected seat')
  }
  if (!shortcut(key(layer2B, 'lh-c2-r3'), 'X') || !command(commandBelowCut)) {
    throw new Error('December Layer 2B command is not directly below Command X')
  }
  swapKeys(permille, commandBelowCut)

  const bullet = key(layer2A, 'lh-c0-r0')
  const up = key(layer2B, 'lh-c3-r4')
  if (bullet.primary !== '•' || bullet.primary.codePointAt(0) !== 0x2022 || !colored(bullet, 'key-orange') || key(layer2A, 'lh-c0-r1').primary !== '^') {
    throw new Error('December Layer 2A bullet is not directly above ^')
  }
  if (!shortcut(key(layer2B, 'lh-c3-r3'), 'C') || up.primary !== '↑' || !colored(up, 'key-red')) {
    throw new Error('December Layer 2B up arrow is not directly below Command C')
  }
  swapKeys(bullet, up)

  const tilde = key(layer2A, 'rh-c2-r0')
  const leftArrow = key(layer2B, 'rh-c4-r4')
  if (tilde.primary !== '~' || tilde.primary.codePointAt(0) !== 0x7e || !colored(tilde, 'key-blue')) {
    throw new Error('December Layer 2A tilde is not in the expected seat')
  }
  if (key(layer2B, 'rh-c4-r3').primary !== 'space' || leftArrow.primary !== '←' || !colored(leftArrow, 'key-red')) {
    throw new Error('December Layer 2B left arrow is not directly below Space')
  }
  swapKeys(tilde, leftArrow)
}

function clearLayer2PurplePlaceholders(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2A || !layer2B) throw new Error('Missing December layer')

  const key = (board: DecemberBoard, id: string): KeyboardKeyData => {
    const found = board.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const preserved = [
    [key(layer2B, 'lh-c2-r4'), '‰', 0x2030, 'key-pink'],
    [key(layer2B, 'lh-c3-r4'), '•', 0x2022, 'key-orange'],
    [key(layer2B, 'rh-c4-r4'), '~', 0x7e, 'key-blue']
  ] as const
  for (const [item, symbol, point, color] of preserved) {
    if (item.primary !== symbol || item.primary.codePointAt(0) !== point || !item.className?.split(' ').includes(color)) {
      throw new Error(`December Layer 2B is missing preserved symbol ${symbol}`)
    }
  }

  const topRow = [
    'lh-c0-r0', 'lh-c1-r0', 'lh-c2-r0', 'lh-c3-r0', 'lh-c4-r0', 'lh-c5-r0',
    'rh-c5-r0', 'rh-c4-r0', 'rh-c3-r0', 'rh-c2-r0', 'rh-c1-r0', 'rh-c0-r0'
  ]
  for (const id of topRow) {
    applyAssignment(key(layer2A, id), { primary: '', className: 'key-purple' })
  }

  for (const id of ['lh-c0-r0', 'rh-c0-r0']) {
    const found = key(layer2B, id)
    if (found.primary !== 'F1' || !found.className?.split(' ').includes('key-purple')) {
      throw new Error('December Layer 2B outer function key is not purple F1')
    }
    applyAssignment(found, { primary: '', className: 'key-purple' })
  }
}

function clearLayer2BOuterColumns(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const yellow = (item: KeyboardKeyData, name: string, glyph: string): boolean =>
    item.primary === name &&
    item.secondary?.[0]?.text === glyph &&
    (item.className?.split(' ').includes('key-yellow') ?? false)
  const emptyPurple = (item: KeyboardKeyData): boolean =>
    item.primary === '' && (item.className?.split(' ').includes('key-purple') ?? false)

  const left = [key('lh-c0-r0'), key('lh-c0-r1'), key('lh-c0-r2'), key('lh-c0-r3')]
  if (!emptyPurple(left[0]) || left[1].primary !== '/' || left[1].primary.codePointAt(0) !== 0x2f || !yellow(left[2], 'option', '⌥') || !yellow(left[3], 'control', '⌃')) {
    throw new Error('December Layer 2B leftmost column is not empty, slash, option, control')
  }

  const right = [key('rh-c0-r0'), key('rh-c0-r1'), key('rh-c0-r2'), key('rh-c0-r3')]
  if (!emptyPurple(right[0]) || right[1].primary !== '⌘\n⌥\n⌃' || !yellow(right[2], 'option', '⌥') || !yellow(right[3], 'control', '⌃')) {
    throw new Error('December Layer 2B rightmost column is not empty, combined modifier, option, control')
  }

  for (const item of [...left.slice(1), ...right.slice(1)]) {
    applyAssignment(item, { primary: '', className: 'key-purple' })
  }
}

function replaceLayer2BUndo(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const has = (item: KeyboardKeyData, color: string): boolean => item.className?.split(' ').includes(color) ?? false
  const shortcut = (item: KeyboardKeyData, letter: string): boolean =>
    item.primary === letter &&
    item.secondary?.[0]?.text === '⌘' &&
    item.secondary[0].placement === 'top' &&
    has(item, 'key-blue') &&
    has(item, 'key-shortcut')

  const up = key('lh-c1-r2')
  const command = key('lh-c1-r3')
  const cut = key('lh-c2-r3')
  if (up.primary !== '↑' || !has(up, 'key-blue')) {
    throw new Error('December Layer 2B up arrow is not directly above the command key')
  }
  if (command.primary !== 'command' || command.secondary?.[0]?.text !== '⌘' || !has(command, 'key-yellow')) {
    throw new Error('December Layer 2B command is not directly below the up arrow')
  }
  if (!shortcut(cut, 'X') || !shortcut(key('lh-c3-r3'), 'C') || !shortcut(key('lh-c4-r3'), 'V')) {
    throw new Error('December Layer 2B editing shortcuts are not Command X, C, and V')
  }

  const undo = snapshot(cut)
  undo.primary = 'Z'
  undo.ariaLabel = 'Command Z, Undo'
  undo.note = 'Undo'
  applyAssignment(command, undo)
  if (cut.primary !== 'X' || cut.note !== 'Cut' || cut.ariaLabel !== 'Command X, Cut') {
    throw new Error('December Layer 2B Command X was modified')
  }
}

function swapDecemberGreenSymbols(boards: DecemberBoard[]): void {
  const pairs: [string, string, number, string, number][] = [
    ['midgard-1a', '-', 0x2d, "'", 0x27],
    ['midgard-2a', '-', 0x2d, '/', 0x2f],
    ['midgard-1b', '_', 0x5f, '"', 0x22]
  ]

  for (const [id, rightSymbol, rightPoint, leftSymbol, leftPoint] of pairs) {
    const board = boards.find((item) => item.layout.id === id)
    if (!board) throw new Error(`Missing December board: ${id}`)
    const key = (seat: string): KeyboardKeyData => {
      const found = board.layout.keys.find((item) => item.id === seat)
      if (!found) throw new Error(`Missing December key: ${seat}`)
      return found
    }
    const green = (item: KeyboardKeyData, symbol: string, point: number): boolean =>
      item.primary === symbol &&
      item.primary.codePointAt(0) === point &&
      (item.className?.split(' ').includes('key-green') ?? false)

    const right = key('rh-c0-r1')
    const left = key('lh-c0-r2')
    if (!green(right, rightSymbol, rightPoint) || !green(left, leftSymbol, leftPoint)) {
      throw new Error(`December ${id} green symbols are not in the expected seats`)
    }
    swapKeys(right, left)
  }
}

function swapDecemberPunctuation(boards: DecemberBoard[]): void {
  const pairs: [string, string, string, number, string, string, number][] = [
    ['midgard-1a', 'lh-c0-r3', '!', 0x21, 'rh-c0-r2', '.', 0x2e],
    ['midgard-1b', 'lh-c0-r3', '?', 0x3f, 'rh-c0-r1', '"', 0x22]
  ]

  for (const [id, leftId, leftSymbol, leftPoint, rightId, rightSymbol, rightPoint] of pairs) {
    const board = boards.find((item) => item.layout.id === id)
    if (!board) throw new Error(`Missing December board: ${id}`)
    const key = (seat: string): KeyboardKeyData => {
      const found = board.layout.keys.find((item) => item.id === seat)
      if (!found) throw new Error(`Missing December key: ${seat}`)
      return found
    }
    const green = (item: KeyboardKeyData, symbol: string, point: number): boolean =>
      item.primary === symbol &&
      item.primary.codePointAt(0) === point &&
      (item.className?.split(' ').includes('key-green') ?? false)

    const left = key(leftId)
    const right = key(rightId)
    if (!green(left, leftSymbol, leftPoint) || !green(right, rightSymbol, rightPoint)) {
      throw new Error(`December ${id} green punctuation is not in the expected seats`)
    }
    swapKeys(left, right)
  }
}

function swapLayer1APeriodAndExclamation(boards: DecemberBoard[]): void {
  const layer1A = boards.find((item) => item.layout.id === 'midgard-1a')
  if (!layer1A) throw new Error('Missing December Layer 1A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer1A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const green = (item: KeyboardKeyData, symbol: string, point: number): boolean =>
    item.primary === symbol &&
    item.primary.codePointAt(0) === point &&
    (item.className?.split(' ').includes('key-green') ?? false)

  const period = key('lh-c0-r3')
  const exclamation = key('rh-c0-r2')
  if (key('lh-c1-r3').primary !== 'z' || !green(period, '.', 0x2e)) {
    throw new Error('December Layer 1A period is not directly to the left of z')
  }
  if (key('rh-c1-r2').primary !== 'o' || !green(exclamation, '!', 0x21)) {
    throw new Error('December Layer 1A exclamation mark is not directly to the right of o')
  }
  swapKeys(period, exclamation)
}

function swapLayer1AExclamationAndApostrophe(boards: DecemberBoard[]): void {
  const layer1A = boards.find((item) => item.layout.id === 'midgard-1a')
  if (!layer1A) throw new Error('Missing December Layer 1A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer1A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const green = (item: KeyboardKeyData, symbol: string, point: number): boolean =>
    item.primary === symbol &&
    item.primary.codePointAt(0) === point &&
    (item.className?.split(' ').includes('key-green') ?? false)

  const exclamation = key('lh-c0-r3')
  const apostrophe = key('rh-c0-r1')
  if (key('lh-c1-r3').primary !== 'z' || !green(exclamation, '!', 0x21)) {
    throw new Error('December Layer 1A exclamation mark is not directly to the left of z')
  }
  if (key('rh-c1-r1').primary !== 'g' || !green(apostrophe, "'", 0x27)) {
    throw new Error('December Layer 1A apostrophe is not directly to the right of g')
  }
  if (key('rh-c1-r2').primary !== 'o' || !green(key('rh-c0-r2'), '.', 0x2e)) {
    throw new Error('December Layer 1A period is not directly to the right of o')
  }
  swapKeys(exclamation, apostrophe)
}

function swapLayer2AGreenSymbols(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const colored = (item: KeyboardKeyData, symbol: string, point: number, color: string): boolean =>
    item.primary === symbol &&
    item.primary.codePointAt(0) === point &&
    (item.className?.split(' ').includes(color) ?? false)

  const ampersand = key('rh-c0-r3')
  const combined = key('rh-c2-r4')
  if (key('rh-c2-r3').primary !== '#' || !colored(ampersand, '&', 0x26, 'key-green')) {
    throw new Error('December Layer 2A ampersand is not in the expected seat')
  }
  if (combined.primary !== '⌘\n⌥\n⌃' || !combined.className?.split(' ').includes('key-yellow')) {
    throw new Error('December Layer 2A combined modifier is not directly below #')
  }
  swapKeys(ampersand, combined)

  const pipe = key('rh-c0-r2')
  const arrow = key('rh-c3-r4')
  if (key('rh-c3-r3').primary !== '$' || !colored(pipe, '|', 0x7c, 'key-green')) {
    throw new Error('December Layer 2A pipe is not in the expected seat')
  }
  if (!colored(arrow, '→', 0x2192, 'key-red')) {
    throw new Error('December Layer 2A right arrow is not directly below $')
  }
  swapKeys(pipe, arrow)

  const slash = key('rh-c0-r1')
  const percent = key('lh-c1-r3')
  if (!colored(slash, '/', 0x2f, 'key-green') || !colored(percent, '%', 0x25, 'key-blue')) {
    throw new Error('December Layer 2A slash and percent are not in the expected seats')
  }
  swapKeys(slash, percent)
}

function swapLayer2ACaretAndBackslash(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const colored = (item: KeyboardKeyData, symbol: string, point: number, color: string): boolean =>
    item.primary === symbol &&
    item.primary.codePointAt(0) === point &&
    (item.className?.split(' ').includes(color) ?? false)

  const backslash = key('lh-c0-r3')
  const leftArrow = key('rh-c4-r4')
  if (!colored(backslash, '\\', 0x5c, 'key-green')) {
    throw new Error('December Layer 2A backslash is not in the expected seat')
  }
  if (key('rh-c4-r3').primary !== 'space' || !colored(leftArrow, '←', 0x2190, 'key-red')) {
    throw new Error('December Layer 2A left arrow is not directly below Space')
  }
  swapKeys(backslash, leftArrow)

  const caret = key('lh-c0-r1')
  const control = key('lh-c2-r4')
  if (!colored(caret, '^', 0x5e, 'key-green')) {
    throw new Error('December Layer 2A caret is not in the expected seat')
  }
  if (key('lh-c2-r3').primary !== '1' || control.primary !== 'control' || control.secondary?.[0]?.text !== '⌃' || !control.className?.split(' ').includes('key-yellow')) {
    throw new Error('December Layer 2A control is not directly below 1')
  }
  swapKeys(caret, control)
}

function swapLayer2ATildeAndPercent(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2A || !layer2B) throw new Error('Missing December layer')

  const key = (board: DecemberBoard, id: string): KeyboardKeyData => {
    const found = board.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const colored = (item: KeyboardKeyData, symbol: string, point: number, color: string): boolean =>
    item.primary === symbol &&
    item.primary.codePointAt(0) === point &&
    (item.className?.split(' ').includes(color) ?? false)

  const caret = key(layer2A, 'lh-c2-r4')
  if (key(layer2A, 'lh-c2-r3').primary !== '1' || !colored(caret, '^', 0x5e, 'key-green')) {
    throw new Error('December Layer 2A caret is not directly below 1')
  }

  const up = key(layer2A, 'lh-c3-r4')
  const tilde = key(layer2B, 'rh-c4-r4')
  if (key(layer2A, 'lh-c3-r3').primary !== '2' || !colored(up, '↑', 0x2191, 'key-red')) {
    throw new Error('December Layer 2A up arrow is not directly below 2')
  }
  if (!colored(tilde, '~', 0x7e, 'key-blue')) {
    throw new Error('December Layer 2B tilde is not in the expected seat')
  }
  swapKeys(tilde, up)

  const down = key(layer2A, 'lh-c4-r4')
  const percent = key(layer2A, 'rh-c0-r1')
  if (key(layer2A, 'lh-c4-r3').primary !== '3' || !colored(down, '↓', 0x2193, 'key-red')) {
    throw new Error('December Layer 2A down arrow is not directly below 3')
  }
  if (!colored(percent, '%', 0x25, 'key-blue')) {
    throw new Error('December Layer 2A percent sign is not in the expected seat')
  }
  swapKeys(percent, down)
}

function colorLayer2ASymbolsBlue(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const two = key('lh-c3-r3')
  if (two.primary !== '2' || !two.className?.split(' ').includes('key-blue')) {
    throw new Error('December Layer 2A digit 2 is not blue')
  }

  const seats: [string, string, number][] = [
    ['lh-c1-r3', '/', 0x2f],
    ['lh-c2-r4', '^', 0x5e],
    ['rh-c4-r4', '\\', 0x5c],
    ['rh-c3-r4', '|', 0x7c],
    ['rh-c2-r4', '&', 0x26]
  ]

  for (const [id, symbol, point] of seats) {
    const found = key(id)
    const classes = (found.className ?? '').split(' ').filter(Boolean)
    const color = classes.indexOf('key-green')
    if (found.primary !== symbol || found.primary.codePointAt(0) !== point || color === -1) {
      throw new Error(`December Layer 2A ${symbol} is not a green key in the expected seat`)
    }
    classes[color] = 'key-blue'
    found.className = classes.join(' ')
  }

  const hyphen = key('lh-c0-r2')
  if (hyphen.primary !== '-' || hyphen.primary.codePointAt(0) !== 0x2d || !hyphen.className?.split(' ').includes('key-green')) {
    throw new Error('December Layer 2A hyphen is not green')
  }
}

function copyLayer1AOuterColumnsToLayer2A(boards: DecemberBoard[]): void {
  const layer1A = boards.find((item) => item.layout.id === 'midgard-1a')
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer1A || !layer2A) throw new Error('Missing December layer')

  const key = (board: DecemberBoard, id: string): KeyboardKeyData => {
    const found = board.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const has = (item: KeyboardKeyData, color: string): boolean => item.className?.split(' ').includes(color) ?? false
  const symbol = (item: KeyboardKeyData, text: string, point: number, color: string): boolean =>
    item.primary === text && item.primary.codePointAt(0) === point && has(item, color)

  const hyphen1A = key(layer1A, 'lh-c0-r2')
  const hyphen2A = key(layer2A, 'lh-c0-r2')
  if (!symbol(hyphen1A, '-', 0x2d, 'key-green') || !symbol(hyphen2A, '-', 0x2d, 'key-green')) {
    throw new Error('December hyphen is not already green in both outer columns')
  }

  const copies: [string, (item: KeyboardKeyData) => boolean][] = [
    ['lh-c0-r0', (item) => item.primary === 'F1' && has(item, 'key-purple') && (item.primaryClassName?.split(' ').includes('key-fit') ?? false)],
    ['lh-c0-r1', (item) => symbol(item, '`', 0x60, 'key-green')],
    ['lh-c0-r3', (item) => symbol(item, "'", 0x27, 'key-green')],
    ['rh-c0-r0', (item) => item.primary === 'F12' && has(item, 'key-purple') && (item.primaryClassName?.split(' ').includes('key-fit') ?? false)],
    ['rh-c0-r1', (item) => symbol(item, '!', 0x21, 'key-green')],
    ['rh-c0-r2', (item) => symbol(item, '.', 0x2e, 'key-green')],
    ['rh-c0-r3', (item) => symbol(item, ',', 0x2c, 'key-green')]
  ]

  for (const [id, matches] of copies) {
    const donor = key(layer1A, id)
    if (!matches(donor)) throw new Error(`December Layer 1A ${id} is not the expected outer-column key`)
    applyAssignment(key(layer2A, id), snapshot(donor))
    if (!matches(donor)) throw new Error(`December Layer 1A ${id} was modified`)
  }
}

function clearLayer2AOuterFunctionKeys(boards: DecemberBoard[]): void {
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer2A) throw new Error('Missing December Layer 2A')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2A.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const has = (item: KeyboardKeyData, color: string): boolean => item.className?.split(' ').includes(color) ?? false
  const emptyPurple = (item: KeyboardKeyData): boolean =>
    item.primary === '' && has(item, 'key-purple') && !item.secondary?.length && !item.primaryClassName
  const symbol = (item: KeyboardKeyData, text: string, point: number): boolean =>
    item.primary === text && item.primary.codePointAt(0) === point && has(item, 'key-green')

  const middle = ['lh-c1-r0', 'lh-c2-r0', 'lh-c3-r0', 'lh-c4-r0', 'lh-c5-r0', 'rh-c5-r0', 'rh-c4-r0', 'rh-c3-r0', 'rh-c2-r0', 'rh-c1-r0']
  if (!middle.every((id) => emptyPurple(key(id)))) {
    throw new Error('December Layer 2A top row is not already empty purple')
  }

  const punctuation: [string, string, number][] = [
    ['lh-c0-r1', '`', 0x60],
    ['lh-c0-r2', '-', 0x2d],
    ['lh-c0-r3', "'", 0x27],
    ['rh-c0-r1', '!', 0x21],
    ['rh-c0-r2', '.', 0x2e],
    ['rh-c0-r3', ',', 0x2c]
  ]
  for (const [id, text, point] of punctuation) {
    if (!symbol(key(id), text, point)) throw new Error(`December Layer 2A ${text} is not green`)
  }

  const left = key('lh-c0-r0')
  const right = key('rh-c0-r0')
  if (left.primary !== 'F1' || right.primary !== 'F12' || !has(left, 'key-purple') || !has(right, 'key-purple')) {
    throw new Error('December Layer 2A outer function keys are not F1 and F12')
  }

  const blank = snapshot(key(middle[0]))
  applyAssignment(left, snapshot(key(middle[0])))
  applyAssignment(right, blank)
}

function clearLayer2BSwedishKeys(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const green = (item: KeyboardKeyData, letter: string, point: number): boolean =>
    item.primary === letter &&
    item.primary.codePointAt(0) === point &&
    (item.className?.split(' ').includes('key-green') ?? false)
  const emptyPurple = (item: KeyboardKeyData): boolean =>
    item.primary === '' && (item.className?.split(' ').includes('key-purple') ?? false) && !item.secondary?.length

  const donor = key('lh-c0-r0')
  if (!emptyPurple(donor)) throw new Error('December Layer 2B outer column is not an empty purple key')

  const letters: [string, string, number][] = [
    ['rh-c3-r1', 'Å', 0xc5],
    ['rh-c2-r1', 'Ä', 0xc4],
    ['rh-c1-r1', 'Ö', 0xd6],
    ['rh-c3-r2', 'å', 0xe5],
    ['rh-c2-r2', 'ä', 0xe4],
    ['rh-c1-r2', 'ö', 0xf6]
  ]
  for (const [id, letter, point] of letters) {
    if (!green(key(id), letter, point)) throw new Error(`December Layer 2B ${letter} is not green`)
    applyAssignment(key(id), snapshot(donor))
  }
}

function swapLayer1BDashAndLayer2BArrow(boards: DecemberBoard[]): void {
  const layer1B = boards.find((item) => item.layout.id === 'midgard-1b')
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer1B || !layer2B) throw new Error('Missing December layer')

  const key = (board: DecemberBoard, id: string): KeyboardKeyData => {
    const found = board.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const colored = (item: KeyboardKeyData, symbol: string, point: number, color: string): boolean =>
    item.primary === symbol &&
    item.primary.codePointAt(0) === point &&
    (item.className?.split(' ').includes(color) ?? false)

  const dash = key(layer1B, 'rh-c4-r0')
  const arrow = key(layer2B, 'lh-c4-r4')
  if (key(layer1B, 'rh-c4-r1').primary !== 'L' || !colored(dash, '—', 0x2014, 'key-orange')) {
    throw new Error('December Layer 1B em dash is not directly above L')
  }
  const paste = key(layer2B, 'lh-c4-r3')
  if (paste.primary !== 'V' || paste.secondary?.[0]?.text !== '⌘' || !colored(arrow, '↓', 0x2193, 'key-red')) {
    throw new Error('December Layer 2B down arrow is not directly below Command V')
  }
  swapKeys(dash, arrow)
}

function clearLayer1BRightTopRow(boards: DecemberBoard[]): void {
  const layer1B = boards.find((item) => item.layout.id === 'midgard-1b')
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer1B || !layer2A || !layer2B) throw new Error('Missing December layer')

  const key = (board: DecemberBoard, id: string): KeyboardKeyData => {
    const found = board.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const colored = (item: KeyboardKeyData, symbol: string, point: number, color: string): boolean =>
    item.primary === symbol &&
    item.primary.codePointAt(0) === point &&
    (item.className?.split(' ').includes(color) ?? false)
  const emptyPurple = (item: KeyboardKeyData): boolean =>
    item.primary === '' &&
    (item.className?.split(' ').includes('key-purple') ?? false) &&
    !item.secondary?.length &&
    !item.primaryClassName

  const donor = key(layer2A, 'lh-c0-r0')
  if (!emptyPurple(donor)) throw new Error('December Layer 2A top row is not an empty purple key')
  if (key(layer1B, 'rh-c5-r0').primary !== 'F19') throw new Error('December Layer 1B F19 is not in the expected seat')
  if (!colored(key(layer2B, 'lh-c4-r4'), '—', 0x2014, 'key-orange')) {
    throw new Error('December em dash is not directly below Command V')
  }

  const arrows: [string, string, number, string, string][] = [
    ['rh-c4-r0', '↓', 0x2193, 'rh-c4-r1', 'L'],
    ['rh-c3-r0', '←', 0x2190, 'rh-c3-r1', 'U'],
    ['rh-c2-r0', '↑', 0x2191, 'rh-c2-r1', 'Y'],
    ['rh-c1-r0', '↓', 0x2193, 'rh-c1-r1', 'G']
  ]
  for (const [id, symbol, point, below, letter] of arrows) {
    if (key(layer1B, below).primary !== letter || !colored(key(layer1B, id), symbol, point, 'key-red')) {
      throw new Error(`December Layer 1B ${symbol} is not directly above ${letter}`)
    }
  }

  const modifier = key(layer1B, 'rh-c0-r0')
  if (modifier.primary !== '⌘\n⌥\n⌃' || !modifier.className?.split(' ').includes('key-yellow')) {
    throw new Error('December Layer 1B combined modifier is not at the end of the top row')
  }

  for (const id of ['rh-c4-r0', 'rh-c3-r0', 'rh-c2-r0', 'rh-c1-r0', 'rh-c0-r0']) {
    applyAssignment(key(layer1B, id), snapshot(donor))
  }
}

function shiftLayer1BFunctionKeys(boards: DecemberBoard[]): void {
  const layer1B = boards.find((item) => item.layout.id === 'midgard-1b')
  if (!layer1B) throw new Error('Missing December Layer 1B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer1B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const seats = [
    'lh-c0-r0',
    'lh-c1-r0',
    'lh-c2-r0',
    'lh-c3-r0',
    'lh-c4-r0',
    'lh-c5-r0',
    'rh-c5-r0',
    'rh-c4-r0'
  ]
  const expected = ['—', 'F13', 'F14', 'F15', 'F16', 'F17', 'F18', 'F19']
  const originals = seats.map((id, index) => {
    const found = key(id)
    if (found.primary !== expected[index]) {
      throw new Error(`December Layer 1B shift seat is not ${expected[index]}`)
    }
    if (index === 0 && found.primary.codePointAt(0) !== 0x2014) {
      throw new Error('December Layer 1B em dash is not U+2014')
    }
    return snapshot(found)
  })

  seats.forEach((id, index) => {
    applyAssignment(key(id), originals[(index + 1) % seats.length])
  })
}

const highlightLetterFrequency = true

const frequentLetters = new Set([
  'z', 'j', 'q', 'x', 'k', 'v', 'b', 'å', 'ä', 'ö',
  'Z', 'J', 'Q', 'X', 'K', 'V', 'B', 'Å', 'Ä', 'Ö'
])

function highlightFrequentLetters(board: DecemberBoard): void {
  if (!highlightLetterFrequency) return
  for (const key of board.layout.keys) {
    if (!frequentLetters.has(key.primary)) continue
    const classes = new Set((key.primaryClassName ?? '').split(' ').filter(Boolean))
    classes.add('key-frequency')
    key.primaryClassName = [...classes].join(' ')
  }
}

export function createDecemberBoards(): DecemberBoard[] {
  const boards = structuredClone(midgardBoards) as DecemberBoard[]
  for (const board of boards) {
    if (board.layout.id !== 'midgard-1a' && board.layout.id !== 'midgard-1b') continue
    board.description = 'Colemak - Original'
    applyOriginalColemak(board)
    swapSwedishLetters(board)
    swapDAndM(board)
    swapVJKB(board)
    swapGAndM(board)
    swapHBackspaceAndReturn(board)
    swapSpaceTabAndEscape(board)
    swapSymbolsAndModifiers(board)
    adjustLayer1BPunctuation(board, boards)
    highlightFrequentLetters(board)
  }
  swapCrossLayerModifiers(boards)
  colorOuterRightColumn(boards)
  exchangeLayer1AOuterColumns(boards)
  swapLayer1APeriodAndComma(boards)
  exchangeLayer1BOuterColumns(boards)
  swapLayer1BColonAndSemicolon(boards)
  swapCommandsWithDashAndUnderscore(boards)
  swapQuoteAndExclamation(boards)
  replaceLayer1AOperators(boards)
  replaceLayer1BOperators(boards)
  swapAcuteAndCommand(boards)
  moveFunctionKeysToLayer1A(boards)
  shiftLayer1BFunctionKeys(boards)
  swapLayer2AControls(boards)
  swapLayer2BControls(boards)
  replaceLayer2BOperators(boards)
  swapLayer2AAtAndPermille(boards)
  swapLayer2APermilleAndModifier(boards)
  replaceLayer2AOperators(boards)
  colorDecemberSpaceKeys(boards)
  swapLayer2BArrows(boards)
  swapLayer2BHomeAndPageDown(boards)
  colorDecemberLayerKeys(boards)
  swapLayer2BUpAndDown(boards)
  swapLayer2BPageKeys(boards)
  swapLayer2APercentAndPermille(boards)
  swapLayer2ASymbolsAndModifiers(boards)
  swapLayer2AAtCaretAndModifiers(boards)
  swapLayer2AAmpersandPipeAndBackslash(boards)
  swapLayer2AHyphenAndBullet(boards)
  colorDecemberPunctuation(boards)
  colorDecemberSpaceAndOperators(boards)
  colorDecemberLayerKeysRed(boards)
  colorDecemberLayer2ASymbols(boards)
  swapDecemberOperators(boards)
  swapDecemberShifts(boards)
  replaceDecemberThumbKeys(boards)
  replaceDecemberLayerSelectors(boards)
  arrangeLayer2BModifiers(boards)
  replaceLayer2BOuterShifts(boards)
  replaceLayer2BOuterFunctionKeys(boards)
  preserveLayer2ASymbols(boards)
  clearLayer2PurplePlaceholders(boards)
  clearLayer2BOuterColumns(boards)
  replaceLayer2BUndo(boards)
  swapDecemberGreenSymbols(boards)
  swapDecemberPunctuation(boards)
  swapLayer1APeriodAndExclamation(boards)
  swapLayer1AExclamationAndApostrophe(boards)
  swapLayer2AGreenSymbols(boards)
  swapLayer2ACaretAndBackslash(boards)
  swapLayer2ATildeAndPercent(boards)
  colorLayer2ASymbolsBlue(boards)
  copyLayer1AOuterColumnsToLayer2A(boards)
  clearLayer2AOuterFunctionKeys(boards)
  clearLayer2BSwedishKeys(boards)
  swapLayer1BDashAndLayer2BArrow(boards)
  clearLayer1BRightTopRow(boards)
  assignLayer2ASystemIcons(boards)
  clearLayer2BRightPlaceholders(boards)
  moveLayer2BCommandBackspace(boards)
  moveLayer2BOptionForwardDelete(boards)
  moveLayer2BForwardDelete(boards)
  raiseLayer2BDeletionKeys(boards)
  colorLayer2BSpecialCharactersPink(boards)
  replaceDecemberHomeRowThumbKeys(boards)
  hideDecemberLayer2BCenterNote(boards)
  return boards
}

function assignLayer2ASystemIcons(boards: DecemberBoard[]): void {
  const layer1A = boards.find((item) => item.layout.id === 'midgard-1a')
  const layer2A = boards.find((item) => item.layout.id === 'midgard-2a')
  if (!layer1A || !layer2A) throw new Error('Missing December layer')

  const key = (board: DecemberBoard, id: string): KeyboardKeyData => {
    const found = board.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }

  const seats: [string, SystemIconId, string][] = [
    ['lh-c0-r0', 'brightness-down', 'F1'],
    ['lh-c1-r0', 'brightness-up', 'F2'],
    ['lh-c2-r0', 'mission-control', 'F3'],
    ['lh-c3-r0', 'spotlight', 'F4'],
    ['lh-c4-r0', 'dictation', 'F5'],
    ['lh-c5-r0', 'focus', 'F6'],
    ['rh-c5-r0', 'previous-track', 'F7'],
    ['rh-c4-r0', 'play-pause', 'F8'],
    ['rh-c3-r0', 'next-track', 'F9'],
    ['rh-c2-r0', 'mute', 'F10'],
    ['rh-c1-r0', 'volume-down', 'F11'],
    ['rh-c0-r0', 'volume-up', 'F12']
  ]

  for (const [id, iconId, label] of seats) {
    const reference = key(layer1A, id)
    const target = key(layer2A, id)
    const purple = target.className?.split(' ').includes('key-purple') ?? false
    if (reference.primary !== label) throw new Error(`December Layer 1A ${label} is not in the expected seat`)
    if (target.primary !== '' || !purple || target.icon) {
      throw new Error(`December Layer 2A ${label} seat is not an empty purple key`)
    }
    target.icon = iconId
    target.ariaLabel = systemIcons[iconId].label
  }
}

function clearLayer2BRightPlaceholders(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const colored = (item: KeyboardKeyData, symbol: string, point: number, color: string): boolean =>
    item.primary === symbol &&
    item.primary.codePointAt(0) === point &&
    (item.className?.split(' ').includes(color) ?? false) &&
    !item.icon
  const emptyPurple = (item: KeyboardKeyData): boolean =>
    item.primary === '' &&
    (item.className?.split(' ').includes('key-purple') ?? false) &&
    !item.secondary?.length &&
    !item.primaryClassName &&
    !item.icon

  const donor = key('lh-c0-r0')
  if (!emptyPurple(donor)) throw new Error('December Layer 2B outer column is not an empty purple key')

  const up = key('rh-c4-r4')
  if (key('rh-c4-r3').primary !== 'space' || !colored(up, '↑', 0x2191, 'key-red')) {
    throw new Error('December Layer 2B up arrow is not directly below Space')
  }

  const optionDelete = key('rh-c3-r3')
  const right = key('rh-c3-r4')
  if (
    optionDelete.primary !== '⌦' ||
    optionDelete.secondary?.[0]?.text !== '⌥' ||
    !colored(right, '→', 0x2192, 'key-red')
  ) {
    throw new Error('December Layer 2B right arrow is not directly below Option Forward Delete')
  }

  const left = key('rh-c1-r3')
  if (!emptyPurple(key('rh-c1-r2')) || !colored(left, '←', 0x2190, 'key-red')) {
    throw new Error('December Layer 2B left arrow is not directly below the former ö key')
  }

  const forwardDelete = key('rh-c2-r3')
  const colon = key('rh-c2-r4')
  if (forwardDelete.primary !== '⌦' || forwardDelete.secondary?.length || !colored(colon, ':', 0x3a, 'key-orange')) {
    throw new Error('December Layer 2B colon is not directly below Forward Delete')
  }

  const blank = snapshot(donor)
  for (const target of [up, right, left, colon]) applyAssignment(target, blank)
}

function moveLayer2BCommandBackspace(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const shortcut = (item: KeyboardKeyData, glyph: string, note: string): boolean =>
    item.primary === '⌫' &&
    item.primary.codePointAt(0) === 0x232b &&
    item.secondary?.length === 1 &&
    item.secondary[0]?.text === glyph &&
    item.secondary[0]?.placement === 'top' &&
    item.secondary[0]?.size === 15 &&
    item.primaryPlacement === 'bottom' &&
    item.primarySize === 22 &&
    item.className === 'key-blue key-shortcut' &&
    item.note === note &&
    !item.icon

  const command = key('rh-c4-r1')
  const option = key('rh-c4-r2')
  const destination = key('rh-c3-r2')
  const emptyPurple =
    destination.primary === '' &&
    destination.className === 'key-purple' &&
    !destination.secondary?.length &&
    !destination.primaryClassName &&
    !destination.icon
  if (!shortcut(command, '⌘', 'Delete to start of line') || command.y >= option.y || command.x !== option.x) {
    throw new Error('December Layer 2B Command Backspace is not directly above Option Backspace')
  }
  if (!shortcut(option, '⌥', 'Delete previous word')) {
    throw new Error('December Layer 2B Option Backspace is not in its expected seat')
  }
  if (!emptyPurple || destination.y !== option.y || destination.x <= option.x) {
    throw new Error('December Layer 2B key to the right of Option Backspace is not an empty purple key')
  }

  const optionBefore = snapshot(option)
  swapKeys(command, destination)
  const optionAfter = snapshot(option)
  if (JSON.stringify(optionBefore) !== JSON.stringify(optionAfter)) {
    throw new Error('December Layer 2B Option Backspace changed')
  }
}

function moveLayer2BOptionForwardDelete(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const backspace = (item: KeyboardKeyData, glyph: string, note: string): boolean =>
    item.primary === '⌫' &&
    item.primary.codePointAt(0) === 0x232b &&
    item.secondary?.length === 1 &&
    item.secondary[0]?.text === glyph &&
    item.className === 'key-blue key-shortcut' &&
    item.note === note &&
    !item.icon
  const forward = (item: KeyboardKeyData, glyph: string | undefined, note: string | undefined): boolean =>
    item.primary === '⌦' &&
    item.primary.codePointAt(0) === 0x2326 &&
    (glyph === undefined
      ? !item.secondary?.length
      : item.secondary?.length === 1 &&
        item.secondary[0]?.text === glyph &&
        item.secondary[0]?.placement === 'top' &&
        item.secondary[0]?.size === 15 &&
        item.primaryPlacement === 'bottom' &&
        item.primarySize === 22 &&
        item.className === 'key-blue key-shortcut') &&
    item.note === note &&
    !item.icon

  const command = key('rh-c3-r2')
  const optionBackspace = key('rh-c4-r2')
  const optionDelete = key('rh-c3-r3')
  const forwardDelete = key('rh-c2-r3')
  const destination = key('rh-c2-r2')
  const emptyPurple =
    destination.primary === '' &&
    destination.className === 'key-purple' &&
    !destination.secondary?.length &&
    !destination.primaryClassName &&
    !destination.icon
  const besideCommand = layer2B.layout.keys.some((item) =>
    item.y === command.y && item.x > command.x && item.x < destination.x
  )
  if (!backspace(command, '⌘', 'Delete to start of line')) {
    throw new Error('December Layer 2B Command Backspace is not in its expected seat')
  }
  if (!backspace(optionBackspace, '⌥', 'Delete previous word')) {
    throw new Error('December Layer 2B Option Backspace is not in its expected seat')
  }
  if (!forward(optionDelete, '⌥', 'Delete next word') || optionDelete.x !== command.x || optionDelete.y <= command.y) {
    throw new Error('December Layer 2B Option Forward Delete is not directly below Command Backspace')
  }
  if (!forward(forwardDelete, undefined, undefined) || forwardDelete.ariaLabel !== 'forward delete') {
    throw new Error('December Layer 2B Forward Delete is not in its expected seat')
  }
  if (!emptyPurple || destination.y !== command.y || destination.x <= command.x || besideCommand) {
    throw new Error('December Layer 2B key to the right of Command Backspace is not an empty purple key')
  }

  const preserved = [command, optionBackspace, forwardDelete].map(snapshot)
  swapKeys(optionDelete, destination)
  const after = [command, optionBackspace, forwardDelete].map(snapshot)
  if (JSON.stringify(preserved) !== JSON.stringify(after)) {
    throw new Error('December Layer 2B deletion keys changed')
  }
}

function moveLayer2BForwardDelete(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const backspace = (item: KeyboardKeyData, glyph: string, note: string): boolean =>
    item.primary === '⌫' &&
    item.primary.codePointAt(0) === 0x232b &&
    item.secondary?.length === 1 &&
    item.secondary[0]?.text === glyph &&
    item.className === 'key-blue key-shortcut' &&
    item.note === note &&
    !item.icon
  const optionForward = (item: KeyboardKeyData): boolean =>
    item.primary === '⌦' &&
    item.primary.codePointAt(0) === 0x2326 &&
    item.secondary?.length === 1 &&
    item.secondary[0]?.text === '⌥' &&
    item.className === 'key-blue key-shortcut' &&
    item.note === 'Delete next word' &&
    !item.icon
  const forwardDeleteKey = (item: KeyboardKeyData): boolean =>
    item.primary === '⌦' &&
    item.primary.codePointAt(0) === 0x2326 &&
    !item.secondary?.length &&
    item.className === 'key-blue' &&
    item.ariaLabel === 'forward delete' &&
    !item.icon

  const optionBackspace = key('rh-c4-r2')
  const command = key('rh-c3-r2')
  const optionDelete = key('rh-c2-r2')
  const forwardDelete = key('rh-c2-r3')
  const destination = key('rh-c1-r2')
  const emptyPurple =
    destination.primary === '' &&
    destination.className === 'key-purple' &&
    !destination.secondary?.length &&
    !destination.primaryClassName &&
    !destination.icon
  const between = layer2B.layout.keys.some((item) => item.x > optionDelete.x && item.x < destination.x)
  if (!backspace(optionBackspace, '⌥', 'Delete previous word') || !backspace(command, '⌘', 'Delete to start of line')) {
    throw new Error('December Layer 2B backspace keys are not in their expected seats')
  }
  if (!optionForward(optionDelete)) {
    throw new Error('December Layer 2B Option Forward Delete is not in its expected seat')
  }
  if (!forwardDeleteKey(forwardDelete) || forwardDelete.x !== optionDelete.x || forwardDelete.y <= optionDelete.y) {
    throw new Error('December Layer 2B Forward Delete is not directly below Option Forward Delete')
  }
  if (!emptyPurple || destination.x <= optionDelete.x || between) {
    throw new Error('December Layer 2B key to the right of Option Forward Delete is not an empty purple key')
  }
  if (!(optionBackspace.x < command.x && command.x < optionDelete.x && optionDelete.x < destination.x)) {
    throw new Error('December Layer 2B deletion home row is not ordered left to right')
  }

  const preserved = [optionBackspace, command, optionDelete].map(snapshot)
  swapKeys(forwardDelete, destination)
  const after = [optionBackspace, command, optionDelete].map(snapshot)
  if (JSON.stringify(preserved) !== JSON.stringify(after)) {
    throw new Error('December Layer 2B deletion keys changed')
  }
}

function raiseLayer2BDeletionKeys(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const backspace = (item: KeyboardKeyData, glyph: string, note: string): boolean =>
    item.primary === '⌫' &&
    item.primary.codePointAt(0) === 0x232b &&
    item.secondary?.length === 1 &&
    item.secondary[0]?.text === glyph &&
    item.className === 'key-blue key-shortcut' &&
    item.note === note &&
    !item.icon
  const optionForward = (item: KeyboardKeyData): boolean =>
    item.primary === '⌦' &&
    item.primary.codePointAt(0) === 0x2326 &&
    item.secondary?.length === 1 &&
    item.secondary[0]?.text === '⌥' &&
    item.className === 'key-blue key-shortcut' &&
    item.note === 'Delete next word' &&
    !item.icon
  const forwardDeleteKey = (item: KeyboardKeyData): boolean =>
    item.primary === '⌦' &&
    item.primary.codePointAt(0) === 0x2326 &&
    !item.secondary?.length &&
    item.className === 'key-blue' &&
    item.ariaLabel === 'forward delete' &&
    !item.icon
  const emptyPurple = (item: KeyboardKeyData): boolean =>
    item.primary === '' &&
    item.className === 'key-purple' &&
    !item.secondary?.length &&
    !item.primaryClassName &&
    !item.icon
  const directlyAbove = (upper: KeyboardKeyData, lower: KeyboardKeyData): boolean =>
    upper.x === lower.x &&
    upper.y < lower.y &&
    !layer2B.layout.keys.some((item) => item.x === lower.x && item.y > upper.y && item.y < lower.y)

  const leftArrows: [string, string, number][] = [
    ['lh-c1-r2', '↑', 0x2191],
    ['lh-c2-r2', '↓', 0x2193],
    ['lh-c3-r2', '←', 0x2190],
    ['lh-c4-r2', '→', 0x2192]
  ]
  const leftKeys = leftArrows.map(([id, symbol, point]) => {
    const item = key(id)
    if (item.primary !== symbol || item.primary.codePointAt(0) !== point || item.className !== 'key-blue' || item.icon) {
      throw new Error('December Layer 2B left navigation arrows are not in their expected seats')
    }
    return item
  })
  const arrowStyle = (item: KeyAssignmentSnapshot): string => JSON.stringify({ ...item, primary: '', ariaLabel: '' })
  const template = snapshot(leftKeys[0])
  if (leftKeys.some((item) => arrowStyle(snapshot(item)) !== arrowStyle(template))) {
    throw new Error('December Layer 2B left navigation arrows do not share one visual style')
  }

  const moves: [string, string, string, number, (item: KeyboardKeyData) => boolean][] = [
    ['rh-c4-r2', 'rh-c4-r1', '↑', 0x2191, (item) => backspace(item, '⌥', 'Delete previous word')],
    ['rh-c3-r2', 'rh-c3-r1', '↓', 0x2193, (item) => backspace(item, '⌘', 'Delete to start of line')],
    ['rh-c2-r2', 'rh-c2-r1', '←', 0x2190, optionForward],
    ['rh-c1-r2', 'rh-c1-r1', '→', 0x2192, forwardDeleteKey]
  ]
  const pairs = moves.map(([homeId, aboveId, symbol, point, matches]) => {
    const home = key(homeId)
    const above = key(aboveId)
    if (!matches(home) || !emptyPurple(above) || !directlyAbove(above, home)) {
      throw new Error(`December Layer 2B ${symbol} seat is not an empty purple key directly above its deletion key`)
    }
    return { home, above, symbol, point, deletion: snapshot(home) }
  })
  if (!pairs.every((item, index) => index === 0 || pairs[index - 1].home.x < item.home.x)) {
    throw new Error('December Layer 2B right home row is not ordered left to right')
  }

  const preserved = leftKeys.map(snapshot)
  for (const item of pairs) {
    applyAssignment(item.above, item.deletion)
    applyAssignment(item.home, { ...template, primary: item.symbol, ariaLabel: item.symbol })
  }
  if (JSON.stringify(preserved) !== JSON.stringify(leftKeys.map(snapshot))) {
    throw new Error('December Layer 2B left navigation arrows changed')
  }
}

function colorLayer2BSpecialCharactersPink(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')

  const key = (id: string): KeyboardKeyData => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found) throw new Error(`Missing December key: ${id}`)
    return found
  }
  const shortcut = (item: KeyboardKeyData, letter: string): boolean =>
    item.primary === letter &&
    item.secondary?.length === 1 &&
    item.secondary[0]?.text === '⌘' &&
    item.className === 'key-blue key-shortcut'
  const symbol = (item: KeyboardKeyData, text: string, point: number, color: string): boolean =>
    item.primary === text &&
    item.primary.codePointAt(0) === point &&
    item.className === color &&
    !item.icon
  const directlyBelow = (lower: KeyboardKeyData, upper: KeyboardKeyData): boolean =>
    lower.x === upper.x &&
    lower.y > upper.y &&
    !layer2B.layout.keys.some((item) => item.x === upper.x && item.y > upper.y && item.y < lower.y)

  const cut = key('lh-c2-r3')
  const copy = key('lh-c3-r3')
  const paste = key('lh-c4-r3')
  const permille = key('lh-c2-r4')
  const bullet = key('lh-c3-r4')
  const dash = key('lh-c4-r4')
  if (!shortcut(cut, 'X') || !shortcut(copy, 'C') || !shortcut(paste, 'V')) {
    throw new Error('December Layer 2B editing shortcuts are not Command X, C, and V')
  }
  if (!symbol(permille, '‰', 0x2030, 'key-pink') || !directlyBelow(permille, cut)) {
    throw new Error('December Layer 2B per mille sign is not directly below Command X')
  }
  if (!symbol(bullet, '•', 0x2022, 'key-orange') || !directlyBelow(bullet, copy)) {
    throw new Error('December Layer 2B bullet is not directly below Command C')
  }
  if (!symbol(dash, '—', 0x2014, 'key-orange') || !directlyBelow(dash, paste)) {
    throw new Error('December Layer 2B em dash is not directly below Command V')
  }
  if (!(permille.x < bullet.x && bullet.x < dash.x)) {
    throw new Error('December Layer 2B special characters are not ordered left to right')
  }

  const pink = permille.className
  for (const item of [bullet, dash]) {
    const classes = (item.className ?? '').split(' ').filter(Boolean)
    const color = classes.indexOf('key-orange')
    if (color === -1) throw new Error('December Layer 2B special character is not orange')
    classes[color] = 'key-pink'
    item.className = classes.join(' ')
    if (item.className !== pink) throw new Error('December Layer 2B pink styling does not match the per mille key')
  }

  const shortcuts = [cut, copy, paste].map(snapshot)
  swapKeys(permille, dash)
  if (JSON.stringify(shortcuts) !== JSON.stringify([cut, copy, paste].map(snapshot))) {
    throw new Error('December Layer 2B editing shortcuts changed')
  }
  if (!symbol(permille, '—', 0x2014, 'key-pink') || !symbol(bullet, '•', 0x2022, 'key-pink') || !symbol(dash, '‰', 0x2030, 'key-pink')) {
    throw new Error('December Layer 2B special characters are not pink in the expected order')
  }
}

function replaceDecemberHomeRowThumbKeys(boards: DecemberBoard[]): void {
  const layers = ['midgard-1a', 'midgard-1b', 'midgard-2a', 'midgard-2b']
  const seats = ['lh-thumb-layer', 'rh-thumb-mod']
  const isShift = (item: KeyboardKeyData): boolean =>
    item.primary === 'shift' &&
    item.secondary?.length === 1 &&
    item.secondary[0]?.text === '↑' &&
    item.className === 'key-yellow'

  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')
  const topShifts = ['lh-c1-r0', 'rh-c1-r0'].map((id) => {
    const found = layer2B.layout.keys.find((item) => item.id === id)
    if (!found || !isShift(found)) throw new Error('December Layer 2B top-row Shift is not in its expected seat')
    return found
  })
  const topBefore = topShifts.map(snapshot)

  const homeRow = {
    primary: 'row',
    primarySize: 20,
    primaryPlacement: 'bottom' as const,
    primaryClassName: 'key-home-row',
    secondary: [{ text: 'home', placement: 'top' as const, size: 20, className: 'key-home-row' }],
    className: 'key-yellow',
    ariaLabel: 'home row'
  }

  let changed = 0
  for (const id of layers) {
    const board = boards.find((item) => item.layout.id === id)
    if (!board) throw new Error(`Missing December board: ${id}`)
    for (const seat of seats) {
      const found = board.layout.keys.find((item) => item.id === seat)
      if (!found || !isShift(found)) throw new Error(`December ${id} ${seat} is not a yellow thumb Shift`)
      applyAssignment(found, structuredClone(homeRow))
      changed += 1
    }
  }
  if (changed !== 8) throw new Error('December Home Row thumb keys were not exactly eight')
  if (JSON.stringify(topBefore) !== JSON.stringify(topShifts.map(snapshot))) {
    throw new Error('December Layer 2B top-row Shift keys changed')
  }
}

function hideDecemberLayer2BCenterNote(boards: DecemberBoard[]): void {
  const layer2B = boards.find((item) => item.layout.id === 'midgard-2b')
  if (!layer2B) throw new Error('Missing December Layer 2B')
  layer2B.layout.title.centerNote = false
}
