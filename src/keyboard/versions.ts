import type { DecemberBoard } from './decemberLayers.ts'
import { createDecemberBoards } from './decemberLayers.ts'
import { createJanuaryBoards } from './januaryLayers.ts'
import { midgardBoards } from './midgardLayers.ts'

export type KeyboardVersion = {
  id: string
  label: string
  boards: DecemberBoard[]
}

export const keyboardVersions: KeyboardVersion[] = [
  {
    id: '2026-nov',
    label: '2026 nov',
    boards: midgardBoards
  },
  {
    id: '2026-dec',
    label: '2026 dec',
    boards: createDecemberBoards()
  },
  {
    id: '2027-jan',
    label: '2027 jan',
    boards: createJanuaryBoards()
  }
]

export const defaultKeyboardVersionId = '2027-jan'

export function keyboardVersion(id: string): KeyboardVersion {
  const version = keyboardVersions.find((item) => item.id === id)
  if (!version) {
    throw new Error(`Unknown keyboard version: ${id}`)
  }
  return version
}
