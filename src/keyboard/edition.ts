import type { KeyboardLayout } from './KeyboardKey.ts'

export type KeyboardBoard = {
  title: string
  description: string
  layout: KeyboardLayout
}

export type KeyboardEdition = {
  id: string
  label: string
  compactPanels: boolean
  homeRowModifiers: boolean
  yellowHomeRow?: boolean
  boards: KeyboardBoard[]
}
