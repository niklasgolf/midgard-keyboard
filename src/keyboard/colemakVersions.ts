type CompareTone = 'blue' | 'glacier' | 'green' | 'yellow' | 'purple'

type CompareKey = {
  label: string
  tone: CompareTone
  red?: boolean
  swedish?: boolean
  space?: boolean
}

type CompareOutline = {
  column: number
  row: number
  columns: number
  rows: number
}

type CompareHand = {
  columns: number
  rows: (CompareKey | null)[][]
  outline: CompareOutline
}

type CompareLayout = {
  id: string
  heading: string
  subtitle?: string
  headingTone: 'yellow' | 'light'
  prominent: boolean
  left: CompareHand
  right: CompareHand
}

const redLetters = new Set(['Q', 'Z', 'X', 'V', 'B', 'J', 'K'])
const swedishLetters = new Set(['Å', 'Ä', 'Ö', 'å', 'ä', 'ö'])

function key(label: string, tone: CompareTone): CompareKey {
  if (swedishLetters.has(label)) return { label, tone, swedish: true }
  return redLetters.has(label) ? { label, tone, red: true } : { label, tone }
}

function spaceKey(): CompareKey {
  return { label: 'space', tone: 'purple', space: true }
}

const outlineBlock: CompareOutline = { column: 0, row: 0, columns: 4, rows: 3 }
const outlineInset: CompareOutline = { column: 1, row: 0, columns: 4, rows: 3 }

export const colemakVersionLayouts: CompareLayout[] = [
  {
    id: 'colemak-dh-mgb-jk',
    heading: 'Colemak RSAT EIO',
    subtitle: 'midGard Keyboard Layout',
    headingTone: 'yellow',
    prominent: true,
    left: {
      columns: 4,
      outline: outlineBlock,
      rows: [
        [key('Q', 'blue'), key('F', 'glacier'), key('W', 'glacier'), key('P', 'blue')],
        [key('R', 'glacier'), key('S', 'glacier'), key('A', 'glacier'), key('T', 'blue')],
        [key('Z', 'blue'), key('X', 'blue'), key('V', 'glacier'), key('C', 'glacier')],
        [null, key('Å', 'purple'), key('Ä', 'purple'), key('Ö', 'purple')]
      ]
    },
    right: {
      columns: 4,
      outline: outlineBlock,
      rows: [
        [key('L', 'blue'), key('U', 'blue'), key('Y', 'blue'), key('K', 'green')],
        [spaceKey(), key('E', 'blue'), key('I', 'blue'), key('O', 'blue')],
        [key('N', 'blue'), key('H', 'yellow'), key('D', 'yellow'), key('J', 'green')],
        [key('M', 'green'), key('G', 'green'), key('B', 'green'), null]
      ]
    }
  },
  {
    id: 'colemak-dh-mgb-v',
    heading: 'Colemak DH - MGB - V',
    headingTone: 'light',
    prominent: false,
    left: {
      columns: 5,
      outline: outlineBlock,
      rows: [
        [key('Q', 'blue'), key('W', 'blue'), key('F', 'blue'), key('P', 'blue'), key('B', 'green')],
        [key('A', 'blue'), key('R', 'blue'), key('S', 'blue'), key('T', 'blue'), key('G', 'green')],
        [key('Z', 'blue'), key('X', 'blue'), key('C', 'blue'), key('D', 'yellow'), key('V', 'green')]
      ]
    },
    right: {
      columns: 5,
      outline: outlineInset,
      rows: [
        [key('J', 'green'), key('L', 'blue'), key('U', 'blue'), key('Y', 'blue'), key(';', 'purple')],
        [key('M', 'green'), key('N', 'blue'), key('E', 'blue'), key('I', 'blue'), key('O', 'blue')],
        [key('K', 'green'), key('H', 'yellow'), key(',', 'purple'), key('.', 'purple'), key('/', 'purple')]
      ]
    }
  },
  {
    id: 'colemak-original',
    heading: 'Colemak',
    headingTone: 'light',
    prominent: false,
    left: {
      columns: 5,
      outline: outlineBlock,
      rows: [
        [key('Q', 'blue'), key('W', 'blue'), key('F', 'blue'), key('P', 'blue'), key('G', 'green')],
        [key('A', 'blue'), key('R', 'blue'), key('S', 'blue'), key('T', 'blue'), key('D', 'yellow')],
        [key('Z', 'blue'), key('X', 'blue'), key('C', 'blue'), key('V', 'blue'), key('B', 'green')]
      ]
    },
    right: {
      columns: 5,
      outline: outlineInset,
      rows: [
        [key('J', 'green'), key('L', 'blue'), key('U', 'blue'), key('Y', 'blue'), key(';', 'purple')],
        [key('H', 'yellow'), key('N', 'blue'), key('E', 'blue'), key('I', 'blue'), key('O', 'blue')],
        [key('K', 'green'), key('M', 'green'), key(',', 'purple'), key('.', 'purple'), key('/', 'purple')]
      ]
    }
  }
]

export function createColemakVersionsPage(): HTMLElement {
  const page = document.createElement('div')
  page.className = 'colemak-compare'
  page.append(...colemakVersionLayouts.map(createCompareSection))
  return page
}

function createCompareSection(layout: CompareLayout): HTMLElement {
  const section = document.createElement('section')
  section.className = layout.prominent
    ? 'colemak-section colemak-section-prominent'
    : 'colemak-section'
  section.dataset.layout = layout.id

  const heading = document.createElement('h2')
  heading.className = layout.headingTone === 'yellow'
    ? 'colemak-heading colemak-heading-yellow'
    : 'colemak-heading'
  heading.textContent = layout.heading
  section.append(heading)

  if (layout.subtitle) {
    const subtitle = document.createElement('p')
    subtitle.className = 'colemak-subtitle'
    subtitle.textContent = layout.subtitle
    section.append(subtitle)
  }

  section.append(createCompareBoard(layout))
  return section
}

function createCompareBoard(layout: CompareLayout): HTMLElement {
  const board = document.createElement('div')
  board.className = 'colemak-board'
  board.style.setProperty('--hand-cols', String(layout.left.columns))
  board.setAttribute('role', 'img')
  board.setAttribute('aria-label', describeLayout(layout))
  board.append(createHand(layout.left), createHand(layout.right))
  return board
}

function createHand(hand: CompareHand): HTMLElement {
  const el = document.createElement('div')
  el.className = 'colemak-hand'
  el.style.setProperty('--hand-cols', String(hand.columns))
  el.style.setProperty('--hand-rows', String(hand.rows.length))

  for (const row of hand.rows) {
    for (const item of row) {
      el.append(item ? createCompareKey(item) : createEmptyCell())
    }
  }

  const outline = document.createElement('div')
  outline.className = 'colemak-outline'
  outline.setAttribute('aria-hidden', 'true')
  outline.style.setProperty('--outline-col', String(hand.outline.column))
  outline.style.setProperty('--outline-row', String(hand.outline.row))
  outline.style.setProperty('--outline-cols', String(hand.outline.columns))
  outline.style.setProperty('--outline-rows', String(hand.outline.rows))
  el.append(outline)
  return el
}

function createCompareKey(item: CompareKey): HTMLElement {
  const el = document.createElement('div')
  el.className = `key key-${item.tone}`
  el.setAttribute('aria-hidden', 'true')

  const label = document.createElement('span')
  label.className = item.space
    ? 'key-label colemak-space-label'
    : item.swedish
      ? 'key-label key-home key-swedish'
      : item.red
        ? 'key-label key-home key-frequency'
        : 'key-label key-home'
  label.textContent = item.label
  el.append(label)
  return el
}

function createEmptyCell(): HTMLElement {
  const el = document.createElement('div')
  el.className = 'colemak-empty'
  el.setAttribute('aria-hidden', 'true')
  return el
}

function describeLayout(layout: CompareLayout): string {
  const rows = [...layout.left.rows, ...layout.right.rows]
    .map((row) => row.map((item) => item?.label ?? '').filter(Boolean).join(' '))
    .join(', ')
  return `${layout.heading}. ${rows}`
}
