import type { KeyboardEdition } from './edition.ts'
import { version202611 } from './version-2026-11.ts'
import { version202612 } from './version-2026-12.ts'
import { version202701 } from './version-2027-01.ts'

export type { KeyboardEdition }

export const keyboardVersions: KeyboardEdition[] = [
  version202611,
  version202612,
  version202701
]

export const defaultKeyboardVersionId = '2027-jan'

export function keyboardVersion(id: string): KeyboardEdition {
  const version = keyboardVersions.find((item) => item.id === id)
  if (!version) {
    throw new Error(`Unknown keyboard version: ${id}`)
  }
  return version
}
