import { midgardBoards } from './midgardLayers.ts'

export type MidgardBoard = (typeof midgardBoards)[number]

export function createDecemberBoards(): MidgardBoard[] {
  return structuredClone(midgardBoards)
}
