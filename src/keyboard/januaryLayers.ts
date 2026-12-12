import { createDecemberBoards, type DecemberBoard } from './decemberLayers.ts'

export type JanuaryBoard = DecemberBoard

export function createJanuaryBoards(): JanuaryBoard[] {
  return structuredClone(createDecemberBoards())
}
