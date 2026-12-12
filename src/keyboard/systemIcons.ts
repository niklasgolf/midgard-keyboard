export const systemIconIds = [
  'brightness-down',
  'brightness-up',
  'mission-control',
  'spotlight',
  'dictation',
  'focus',
  'previous-track',
  'play-pause',
  'next-track',
  'mute',
  'volume-down',
  'volume-up'
] as const

export type SystemIconId = (typeof systemIconIds)[number]

export type SystemIconShape =
  | { type: 'circle', cx: number, cy: number, r: number, fill?: string, stroke?: string, strokeWidth?: number }
  | { type: 'line', x1: number, y1: number, x2: number, y2: number, fill?: string, stroke?: string, strokeWidth?: number }
  | { type: 'rect', x: number, y: number, width: number, height: number, rx?: number, fill?: string, stroke?: string, strokeWidth?: number }
  | { type: 'path', d: string, fill?: string, stroke?: string, strokeWidth?: number }

export type SystemIcon = {
  id: SystemIconId
  label: string
  shapes: readonly SystemIconShape[]
}

const ink = '#111111'
const speaker = 'M5 15 H11 L21 7 V33 L11 25 H5 Z'
const rayAngles = [0, 45, 90, 135, 180, 225, 270, 315]

function sun(radius: number, inner: number, outer: number): SystemIconShape[] {
  const shapes: SystemIconShape[] = [
    { type: 'circle', cx: 20, cy: 20, r: radius, fill: 'none', stroke: ink, strokeWidth: 2.8 }
  ]
  for (const angle of rayAngles) {
    const radians = (angle * Math.PI) / 180
    const cos = Math.cos(radians)
    const sin = Math.sin(radians)
    shapes.push({
      type: 'line',
      x1: 20 + inner * cos,
      y1: 20 - inner * sin,
      x2: 20 + outer * cos,
      y2: 20 - outer * sin,
      stroke: ink,
      strokeWidth: 2.8
    })
  }
  return shapes
}

function window(x: number, y: number, width: number, height: number): SystemIconShape {
  return { type: 'rect', x, y, width, height, rx: 1, fill: 'none', stroke: ink, strokeWidth: 2.8 }
}

function filled(d: string): SystemIconShape {
  return { type: 'path', d, fill: ink }
}

function stroke(d: string, strokeWidth = 2.8): SystemIconShape {
  return { type: 'path', d, fill: 'none', stroke: ink, strokeWidth }
}

export const systemIcons: Record<SystemIconId, SystemIcon> = {
  'brightness-down': {
    id: 'brightness-down',
    label: 'Brightness Down',
    shapes: sun(5, 8, 11)
  },
  'brightness-up': {
    id: 'brightness-up',
    label: 'Brightness Up',
    shapes: sun(7, 11, 16)
  },
  'mission-control': {
    id: 'mission-control',
    label: 'Mission Control',
    shapes: [
      window(5, 9, 19, 13),
      window(27, 9, 8, 13),
      window(5, 25, 30, 7)
    ]
  },
  spotlight: {
    id: 'spotlight',
    label: 'Spotlight',
    shapes: [
      { type: 'circle', cx: 17, cy: 17, r: 10, fill: 'none', stroke: ink, strokeWidth: 2.8 },
      stroke('M24.5 24.5 L34 34')
    ]
  },
  dictation: {
    id: 'dictation',
    label: 'Dictation',
    shapes: [
      { type: 'rect', x: 15, y: 4, width: 10, height: 21, rx: 5, fill: 'none', stroke: ink, strokeWidth: 2.8 },
      stroke('M10 19 V21 A10 10 0 0 0 30 21 V19 M20 31 V36 M14 36 H26')
    ]
  },
  focus: {
    id: 'focus',
    label: 'Focus',
    shapes: [filled('M25 5 A15 15 0 1 0 35 25 A15 15 0 0 1 25 5 Z')]
  },
  'previous-track': {
    id: 'previous-track',
    label: 'Previous Track',
    shapes: [
      filled('M19 10 L5 20 L19 30 Z'),
      filled('M34 10 L20 20 L34 30 Z')
    ]
  },
  'play-pause': {
    id: 'play-pause',
    label: 'Play / Pause',
    shapes: [
      filled('M5 9 L21 20 L5 31 Z'),
      { type: 'rect', x: 24, y: 9, width: 4, height: 22, fill: ink },
      { type: 'rect', x: 31, y: 9, width: 4, height: 22, fill: ink }
    ]
  },
  'next-track': {
    id: 'next-track',
    label: 'Next Track',
    shapes: [
      filled('M6 10 L20 20 L6 30 Z'),
      filled('M21 10 L35 20 L21 30 Z')
    ]
  },
  mute: {
    id: 'mute',
    label: 'Mute',
    shapes: [
      filled(speaker),
      stroke('M26 15 L35 25 M35 15 L26 25', 3)
    ]
  },
  'volume-down': {
    id: 'volume-down',
    label: 'Volume Down',
    shapes: [
      filled(speaker),
      stroke('M26 14 Q33 20 26 26', 3)
    ]
  },
  'volume-up': {
    id: 'volume-up',
    label: 'Volume Up',
    shapes: [
      filled(speaker),
      stroke('M26 14 Q33 20 26 26', 3),
      stroke('M31 8 Q43 20 31 32', 3)
    ]
  }
}
