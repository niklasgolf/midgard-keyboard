import './style.css'
import { createColemakVersionsPage } from './keyboard/colemakVersions.ts'
import { createHomeRowModifiersPanel } from './keyboard/HomeRowModifiersPanel.ts'
import { createKeyboardPanel } from './keyboard/Keyboard.ts'
import {
  defaultKeyboardVersionId,
  keyboardVersion,
  keyboardVersions
} from './keyboard/versions.ts'

const comparisonViewId = 'colemak-versions'

const app = document.querySelector<HTMLDivElement>('#app')
if (!app) {
  throw new Error('Missing #app root')
}

app.replaceChildren(createShell())

function createShell(): HTMLElement {
  const shell = document.createElement('div')
  shell.className = 'shell'

  const grid = document.createElement('div')
  grid.className = 'board-grid'

  const comparison = createColemakVersionsPage()
  comparison.hidden = true

  let selectedId = defaultKeyboardVersionId
  const nav = createVersionNav(selectedId, (id) => {
    if (id === selectedId) return
    selectedId = id
    setSelectedVersion(nav, id)
    renderView(grid, comparison, id)
  })

  const stage = document.createElement('main')
  stage.className = 'stage'
  stage.append(grid, comparison)

  shell.append(createHeader(nav), stage)
  renderView(grid, comparison, selectedId)
  return shell
}

function createVersionNav(
  selectedId: string,
  onSelect: (id: string) => void
): HTMLElement {
  const nav = document.createElement('nav')
  nav.className = 'version-nav'
  nav.setAttribute('aria-label', 'Layout version')

  const comparisonButton = document.createElement('button')
  comparisonButton.type = 'button'
  comparisonButton.className = 'version-nav-button version-nav-button-wide'
  comparisonButton.dataset.versionId = comparisonViewId
  comparisonButton.textContent = 'Colemak Versions'
  comparisonButton.setAttribute('aria-pressed', String(comparisonViewId === selectedId))
  comparisonButton.addEventListener('click', () => onSelect(comparisonViewId))
  nav.append(comparisonButton)

  for (const version of keyboardVersions) {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'version-nav-button'
    button.dataset.versionId = version.id
    button.textContent = version.label
    button.setAttribute('aria-pressed', String(version.id === selectedId))
    button.addEventListener('click', () => onSelect(version.id))
    nav.append(button)
  }

  return nav
}

function setSelectedVersion(nav: HTMLElement, id: string): void {
  for (const button of nav.querySelectorAll<HTMLButtonElement>('.version-nav-button')) {
    button.setAttribute('aria-pressed', String(button.dataset.versionId === id))
  }
}

function renderView(grid: HTMLElement, comparison: HTMLElement, id: string): void {
  const showComparison = id === comparisonViewId
  grid.hidden = showComparison
  comparison.hidden = !showComparison
  if (!showComparison) renderVersion(grid, id)
}

function renderVersion(grid: HTMLElement, id: string): void {
  const version = keyboardVersion(id)
  grid.classList.toggle('home-row-yellow', version.yellowHomeRow === true)
  const panels = version.boards.map((board) =>
    createKeyboardPanel(board.title, board.layout, board.description, {
      compact: version.compactPanels
    })
  )
  if (version.homeRowModifiers) {
    const layer1A = version.boards.find((board) => board.layout.id === 'midgard-1a')
    const space = layer1A?.layout.keys.find((key) => key.primary === 'space')
    const leftHomeIds = ['lh-c1-r2', 'lh-c2-r2', 'lh-c3-r2', 'lh-c4-r2']
    const leftLetters = leftHomeIds.map((id) => layer1A?.layout.keys.find((key) => key.id === id))
    const leftCombo = layer1A?.layout.keys.find((key) => key.id === 'lh-c4-r3')
    panels.push(createHomeRowModifiersPanel(
      version.label,
      space?.className ?? 'key-orange',
      space?.id === 'rh-c4-r2',
      leftLetters.every((key) => key) && leftCombo
        ? {
            letters: leftLetters.map((key) => ({
              letter: key?.primary ?? '',
              primaryClassName: key?.primaryClassName
            })),
            combo: {
              primary: leftCombo.primary,
              primaryClassName: leftCombo.primaryClassName,
              className: leftCombo.className
            }
          }
        : undefined
    ))
  }
  grid.replaceChildren(...panels)
}

function createHeader(nav: HTMLElement): HTMLElement {
  const header = document.createElement('header')
  header.className = 'masthead'

  const identity = document.createElement('div')
  identity.className = 'masthead-id'

  const sigil = document.createElement('span')
  sigil.className = 'sigil'
  sigil.setAttribute('aria-hidden', 'true')

  const titles = document.createElement('div')
  titles.className = 'masthead-titles'
  const title = document.createElement('h1')
  title.textContent = 'midGard'
  const subtitle = document.createElement('p')
  subtitle.textContent = 'KEYBOARD SYSTEM'
  titles.append(title, subtitle)
  identity.append(sigil, titles)

  const status = document.createElement('div')
  status.className = 'masthead-status'

  const dot = document.createElement('span')
  dot.className = 'status-dot'
  dot.setAttribute('aria-hidden', 'true')

  const revision = document.createElement('span')
  revision.className = 'rev'
  revision.textContent = 'REV 1.0'

  const separator = document.createElement('span')
  separator.className = 'status-sep'
  separator.setAttribute('aria-hidden', 'true')

  const model = document.createElement('span')
  model.className = 'model'
  model.textContent = 'GO60'

  status.append(dot, revision, separator, model)

  const versionSlot = document.createElement('div')
  versionSlot.className = 'version-nav-slot'
  versionSlot.append(nav)

  header.append(identity, versionSlot, status)
  return header
}
