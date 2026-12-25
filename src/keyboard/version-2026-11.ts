import type { KeyAssignment } from './KeyboardKey.ts'
import type { KeyboardBoard, KeyboardEdition } from './edition.ts'
import { createGo60Layout } from './go60Layout.ts'

const layer2A: Record<string, KeyAssignment> = {
  'lh-c0-r0': {
    primary: '⌘\n⌥\n⌃',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'key-mods',
    className: 'key-yellow',
    ariaLabel: 'command option control'
  },
  'lh-c1-r0': {
    primary: '\\',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '\\'
  },
  'lh-c2-r0': {
    primary: '|',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '|'
  },
  'lh-c3-r0': {
    primary: '&',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '&'
  },
  'lh-c4-r0': {
    primary: '\'',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '\''
  },
  'lh-c5-r0': {
    primary: '"',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '"'
  },
  'rh-c5-r0': {
    primary: '?',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '?'
  },
  'rh-c4-r0': {
    primary: '!',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '!'
  },
  'rh-c3-r0': {
    primary: '^',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '^'
  },
  'rh-c2-r0': {
    primary: '~',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '~'
  },
  'rh-c1-r0': {
    primary: '‰',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-pink',
    ariaLabel: '‰'
  },
  'rh-c0-r0': {
    primary: '⌘\n⌥\n⌃',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'key-mods',
    className: 'key-yellow',
    ariaLabel: 'command option control'
  },
  'lh-c0-r1': {
    primary: '/',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '/'
  },
  'lh-c1-r1': {
    primary: '*',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '*'
  },
  'lh-c2-r1': {
    primary: '7',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '7'
  },
  'lh-c3-r1': {
    primary: '8',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '8'
  },
  'lh-c4-r1': {
    primary: '9',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '9'
  },
  'lh-c5-r1': {
    primary: '+',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '+'
  },
  'rh-c5-r1': {
    primary: '@',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '@'
  },
  'rh-c4-r1': {
    primary: ')',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: ')'
  },
  'rh-c3-r1': {
    primary: '>',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '>'
  },
  'rh-c2-r1': {
    primary: '}',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '}'
  },
  'rh-c1-r1': {
    primary: ']',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: ']'
  },
  'rh-c0-r1': {
    primary: '%',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '%'
  },
  'lh-c0-r2': {
    primary: 'option',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌥',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌥ option'
  },
  'lh-c1-r2': {
    primary: '0',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '0'
  },
  'lh-c2-r2': {
    primary: '4',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '4'
  },
  'lh-c3-r2': {
    primary: '5',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '5'
  },
  'lh-c4-r2': {
    primary: '6',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '6'
  },
  'lh-c5-r2': {
    primary: '=',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '='
  },
  'rh-c5-r2': {
    primary: '•',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '•'
  },
  'rh-c4-r2': {
    primary: '(',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '('
  },
  'rh-c3-r2': {
    primary: '<',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '<'
  },
  'rh-c2-r2': {
    primary: '{',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '{'
  },
  'rh-c1-r2': {
    primary: '[',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '['
  },
  'rh-c0-r2': {
    primary: 'option',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌥',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌥ option'
  },
  'lh-c0-r3': {
    primary: 'control',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌃',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌃ control'
  },
  'lh-c1-r3': {
    primary: 'command',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌘',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌘ command'
  },
  'lh-c2-r3': {
    primary: '1',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '1'
  },
  'lh-c3-r3': {
    primary: '2',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '2'
  },
  'lh-c4-r3': {
    primary: '3',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '3'
  },
  'lh-c5-r3': {
    primary: '-',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '-'
  },
  'rh-c5-r3': {
    primary: ',',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: ','
  },
  'rh-c4-r3': {
    primary: 'space',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-orange',
    ariaLabel: 'space'
  },
  'rh-c3-r3': {
    primary: '$',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '$'
  },
  'rh-c2-r3': {
    primary: '#',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '#'
  },
  'rh-c1-r3': {
    primary: 'command',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌘',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌘ command'
  },
  'rh-c0-r3': {
    primary: 'control',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌃',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌃ control'
  },
  'lh-c2-r4': {
    primary: 'esc',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-white',
    ariaLabel: 'esc'
  },
  'lh-c3-r4': {
    primary: '↑',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '↑'
  },
  'lh-c4-r4': {
    primary: '↓',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '↓'
  },
  'rh-c4-r4': {
    primary: '←',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '←'
  },
  'rh-c3-r4': {
    primary: '→',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '→'
  },
  'rh-c2-r4': {
    primary: 'backspace',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌫',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-white',
    ariaLabel: '⌫ backspace'
  },
  'lh-thumb-layer': {
    primary: 'tab',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⇥',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-white',
    ariaLabel: '⇥ tab'
  },
  'lh-thumb-shift': {
    primary: 'shift',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '↑',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '↑ shift'
  },
  'lh-thumb-ctrl': {
    primary: 'layer',
    primarySize: 12,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '2',
        placement: 'top',
        size: 14
      },
      {
        text: '↑ 4',
        placement: 'bottom',
        size: 12
      }
    ],
    className: 'key-green',
    ariaLabel: '2 layer 4'
  },
  'rh-thumb-alt': {
    primary: 'layer',
    primarySize: 12,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '1',
        placement: 'top',
        size: 14
      },
      {
        text: '↑ 3',
        placement: 'bottom',
        size: 12
      }
    ],
    className: 'key-green',
    ariaLabel: '1 layer 3'
  },
  'rh-thumb-space': {
    primary: 'shift',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '↑',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '↑ shift'
  },
  'rh-thumb-mod': {
    primary: 'return',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⏎',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-white',
    ariaLabel: '⏎ return'
  }
}

const layer1A: Record<string, KeyAssignment> = {
  'lh-c0-r0': {
    primary: '⌘\n⌥\n⌃',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'key-mods',
    className: 'key-yellow',
    ariaLabel: 'command option control'
  },
  'lh-c1-r0': {
    primary: '—',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '—'
  },
  'lh-c2-r0': {
    primary: '´',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '´'
  },
  'lh-c3-r0': {
    primary: '`',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '`'
  },
  'lh-c4-r0': {
    primary: '\'',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '\''
  },
  'lh-c5-r0': {
    primary: '"',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '"'
  },
  'rh-c5-r0': {
    primary: '?',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '?'
  },
  'rh-c4-r0': {
    primary: '!',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '!'
  },
  'rh-c3-r0': {
    primary: 'å',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-swedish',
    className: 'key-blue',
    ariaLabel: 'å'
  },
  'rh-c2-r0': {
    primary: 'ä',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-swedish',
    className: 'key-blue',
    ariaLabel: 'ä'
  },
  'rh-c1-r0': {
    primary: 'ö',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-swedish',
    className: 'key-blue',
    ariaLabel: 'ö'
  },
  'rh-c0-r0': {
    primary: '⌘\n⌥\n⌃',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'key-mods',
    className: 'key-yellow',
    ariaLabel: 'command option control'
  },
  'lh-c0-r1': {
    primary: 'q',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'q'
  },
  'lh-c1-r1': {
    primary: 'b',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'b'
  },
  'lh-c2-r1': {
    primary: 'w',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'w'
  },
  'lh-c3-r1': {
    primary: 'f',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'f'
  },
  'lh-c4-r1': {
    primary: 'p',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'p'
  },
  'lh-c5-r1': {
    primary: 'g',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'g'
  },
  'rh-c5-r1': {
    primary: 'j',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'j'
  },
  'rh-c4-r1': {
    primary: 'l',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'l'
  },
  'rh-c3-r1': {
    primary: 'u',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'u'
  },
  'rh-c2-r1': {
    primary: 'y',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'y'
  },
  'rh-c1-r1': {
    primary: 'k',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'k'
  },
  'rh-c0-r1': {
    primary: 'z',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'z'
  },
  'lh-c0-r2': {
    primary: 'option',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌥',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌥ option'
  },
  'lh-c1-r2': {
    primary: 'a',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'a'
  },
  'lh-c2-r2': {
    primary: 'r',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'r'
  },
  'lh-c3-r2': {
    primary: 's',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 's'
  },
  'lh-c4-r2': {
    primary: 't',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 't'
  },
  'lh-c5-r2': {
    primary: 'd',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'd'
  },
  'rh-c5-r2': {
    primary: '•',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '•'
  },
  'rh-c4-r2': {
    primary: 'n',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'n'
  },
  'rh-c3-r2': {
    primary: 'e',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'e'
  },
  'rh-c2-r2': {
    primary: 'i',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'i'
  },
  'rh-c1-r2': {
    primary: 'o',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'o'
  },
  'rh-c0-r2': {
    primary: 'option',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌥',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌥ option'
  },
  'lh-c0-r3': {
    primary: 'control',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌃',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌃ control'
  },
  'lh-c1-r3': {
    primary: 'command',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌘',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌘ command'
  },
  'lh-c2-r3': {
    primary: 'x',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'x'
  },
  'lh-c3-r3': {
    primary: 'c',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'c'
  },
  'lh-c4-r3': {
    primary: 'v',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'v'
  },
  'lh-c5-r3': {
    primary: '-',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '-'
  },
  'rh-c5-r3': {
    primary: ',',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: ','
  },
  'rh-c4-r3': {
    primary: 'space',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-orange',
    ariaLabel: 'space'
  },
  'rh-c3-r3': {
    primary: 'h',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'h'
  },
  'rh-c2-r3': {
    primary: 'm',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'm'
  },
  'rh-c1-r3': {
    primary: 'command',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌘',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌘ command'
  },
  'rh-c0-r3': {
    primary: 'control',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌃',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌃ control'
  },
  'lh-c2-r4': {
    primary: 'esc',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-white',
    ariaLabel: 'esc'
  },
  'lh-c3-r4': {
    primary: '↑',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '↑'
  },
  'lh-c4-r4': {
    primary: '↓',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '↓'
  },
  'rh-c4-r4': {
    primary: '←',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '←'
  },
  'rh-c3-r4': {
    primary: '→',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '→'
  },
  'rh-c2-r4': {
    primary: 'backspace',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌫',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-white',
    ariaLabel: '⌫ backspace'
  },
  'lh-thumb-layer': {
    primary: 'tab',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⇥',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-white',
    ariaLabel: '⇥ tab'
  },
  'lh-thumb-shift': {
    primary: 'shift',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '↑',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '↑ shift'
  },
  'lh-thumb-ctrl': {
    primary: 'layer',
    primarySize: 12,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '2',
        placement: 'top',
        size: 14
      },
      {
        text: '↑ 4',
        placement: 'bottom',
        size: 12
      }
    ],
    className: 'key-green',
    ariaLabel: '2 layer 4'
  },
  'rh-thumb-alt': {
    primary: 'layer',
    primarySize: 12,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '1',
        placement: 'top',
        size: 14
      },
      {
        text: '↑ 3',
        placement: 'bottom',
        size: 12
      }
    ],
    className: 'key-green',
    ariaLabel: '1 layer 3'
  },
  'rh-thumb-space': {
    primary: 'shift',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '↑',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '↑ shift'
  },
  'rh-thumb-mod': {
    primary: 'return',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⏎',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-white',
    ariaLabel: '⏎ return'
  }
}

const layer2B: Record<string, KeyAssignment> = {
  'lh-c0-r0': {
    primary: '⌘\n⌥\n⌃',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'key-mods',
    className: 'key-yellow',
    ariaLabel: 'command option control'
  },
  'lh-c1-r0': {
    primary: 'F2',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F2'
  },
  'lh-c2-r0': {
    primary: 'F3',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F3'
  },
  'lh-c3-r0': {
    primary: 'F4',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F4'
  },
  'lh-c4-r0': {
    primary: 'F5',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F5'
  },
  'lh-c5-r0': {
    primary: 'F6',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F6'
  },
  'rh-c5-r0': {
    primary: 'F7',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F7'
  },
  'rh-c4-r0': {
    primary: 'F8',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F8'
  },
  'rh-c3-r0': {
    primary: 'F9',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F9'
  },
  'rh-c2-r0': {
    primary: 'F10',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F10'
  },
  'rh-c1-r0': {
    primary: 'F11',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F11'
  },
  'rh-c0-r0': {
    primary: '⌘\n⌥\n⌃',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'key-mods',
    className: 'key-yellow',
    ariaLabel: 'command option control'
  },
  'lh-c0-r1': {
    primary: 'F1',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F1'
  },
  'lh-c1-r1': {
    primary: 'Home',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-blue',
    ariaLabel: 'Home'
  },
  'lh-c2-r1': {
    primary: 'PgUp',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-blue',
    ariaLabel: 'PgUp'
  },
  'lh-c3-r1': {
    primary: 'PgDn',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-blue',
    ariaLabel: 'PgDn'
  },
  'lh-c4-r1': {
    primary: 'End',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-blue',
    ariaLabel: 'End'
  },
  'lh-c5-r1': {
    primary: '',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '+'
  },
  'rh-c5-r1': {
    primary: '',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '@'
  },
  'rh-c4-r1': {
    primary: '⌫',
    primarySize: 22,
    primaryPlacement: 'bottom',
    secondary: [
      {
        text: '⌘',
        placement: 'top',
        size: 15
      }
    ],
    className: 'key-blue key-shortcut',
    ariaLabel: 'Command Backspace, delete to start of line',
    note: 'Delete to start of line'
  },
  'rh-c3-r1': {
    primary: 'Å',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-swedish',
    className: 'key-green',
    ariaLabel: 'Å'
  },
  'rh-c2-r1': {
    primary: 'Ä',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-swedish',
    className: 'key-green',
    ariaLabel: 'Ä'
  },
  'rh-c1-r1': {
    primary: 'Ö',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-swedish',
    className: 'key-green',
    ariaLabel: 'Ö'
  },
  'rh-c0-r1': {
    primary: 'F12',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F12'
  },
  'lh-c0-r2': {
    primary: 'option',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌥',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌥ option'
  },
  'lh-c1-r2': {
    primary: '←',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '←'
  },
  'lh-c2-r2': {
    primary: '↑',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '↑'
  },
  'lh-c3-r2': {
    primary: '↓',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '↓'
  },
  'lh-c4-r2': {
    primary: '→',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '→'
  },
  'lh-c5-r2': {
    primary: '',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '='
  },
  'rh-c5-r2': {
    primary: ':',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: ':'
  },
  'rh-c4-r2': {
    primary: '⌫',
    primarySize: 22,
    primaryPlacement: 'bottom',
    secondary: [
      {
        text: '⌥',
        placement: 'top',
        size: 15
      }
    ],
    className: 'key-blue key-shortcut',
    ariaLabel: 'Option Backspace, delete previous word',
    note: 'Delete previous word'
  },
  'rh-c3-r2': {
    primary: 'å',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-swedish',
    className: 'key-green',
    ariaLabel: 'å'
  },
  'rh-c2-r2': {
    primary: 'ä',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-swedish',
    className: 'key-green',
    ariaLabel: 'ä'
  },
  'rh-c1-r2': {
    primary: 'ö',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-swedish',
    className: 'key-green',
    ariaLabel: 'ö'
  },
  'rh-c0-r2': {
    primary: 'option',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌥',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌥ option'
  },
  'lh-c0-r3': {
    primary: 'control',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌃',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌃ control'
  },
  'lh-c1-r3': {
    primary: 'command',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌘',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌘ command'
  },
  'lh-c2-r3': {
    primary: 'X',
    primarySize: 22,
    primaryPlacement: 'bottom',
    secondary: [
      {
        text: '⌘',
        placement: 'top',
        size: 15
      }
    ],
    className: 'key-blue key-shortcut',
    ariaLabel: 'Command X, Cut',
    note: 'Cut'
  },
  'lh-c3-r3': {
    primary: 'C',
    primarySize: 22,
    primaryPlacement: 'bottom',
    secondary: [
      {
        text: '⌘',
        placement: 'top',
        size: 15
      }
    ],
    className: 'key-blue key-shortcut',
    ariaLabel: 'Command C, Copy',
    note: 'Copy'
  },
  'lh-c4-r3': {
    primary: 'V',
    primarySize: 22,
    primaryPlacement: 'bottom',
    secondary: [
      {
        text: '⌘',
        placement: 'top',
        size: 15
      }
    ],
    className: 'key-blue key-shortcut',
    ariaLabel: 'Command V, Paste',
    note: 'Paste'
  },
  'lh-c5-r3': {
    primary: '_',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '_'
  },
  'rh-c5-r3': {
    primary: ';',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: ';'
  },
  'rh-c4-r3': {
    primary: 'space',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-orange',
    ariaLabel: 'space'
  },
  'rh-c3-r3': {
    primary: '⌦',
    primarySize: 22,
    primaryPlacement: 'bottom',
    secondary: [
      {
        text: '⌥',
        placement: 'top',
        size: 15
      }
    ],
    className: 'key-blue key-shortcut',
    ariaLabel: 'Option Forward Delete, delete next word',
    note: 'Delete next word'
  },
  'rh-c2-r3': {
    primary: '⌦',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'forward delete'
  },
  'rh-c1-r3': {
    primary: 'command',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌘',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌘ command'
  },
  'rh-c0-r3': {
    primary: 'control',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌃',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌃ control'
  },
  'lh-c2-r4': {
    primary: 'esc',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-white',
    ariaLabel: 'esc'
  },
  'lh-c3-r4': {
    primary: '↑',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '↑'
  },
  'lh-c4-r4': {
    primary: '↓',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '↓'
  },
  'rh-c4-r4': {
    primary: '←',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '←'
  },
  'rh-c3-r4': {
    primary: '→',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '→'
  },
  'rh-c2-r4': {
    primary: 'backspace',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌫',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-white',
    ariaLabel: '⌫ backspace'
  },
  'lh-thumb-layer': {
    primary: 'tab',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⇥',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-white',
    ariaLabel: '⇥ tab'
  },
  'lh-thumb-shift': {
    primary: 'shift',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '↑',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '↑ shift'
  },
  'lh-thumb-ctrl': {
    primary: 'layer',
    primarySize: 12,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '2',
        placement: 'top',
        size: 14
      },
      {
        text: '↑ 4',
        placement: 'bottom',
        size: 12
      }
    ],
    className: 'key-green',
    ariaLabel: '2 layer 4'
  },
  'rh-thumb-alt': {
    primary: 'layer',
    primarySize: 12,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '1',
        placement: 'top',
        size: 14
      },
      {
        text: '↑ 3',
        placement: 'bottom',
        size: 12
      }
    ],
    className: 'key-green',
    ariaLabel: '1 layer 3'
  },
  'rh-thumb-space': {
    primary: 'shift',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '↑',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '↑ shift'
  },
  'rh-thumb-mod': {
    primary: 'return',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⏎',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-white',
    ariaLabel: '⏎ return'
  }
}

const layer1B: Record<string, KeyAssignment> = {
  'lh-c0-r0': {
    primary: '⌘\n⌥\n⌃',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'key-mods',
    className: 'key-yellow',
    ariaLabel: 'command option control'
  },
  'lh-c1-r0': {
    primary: 'F13',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F13'
  },
  'lh-c2-r0': {
    primary: 'F14',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F14'
  },
  'lh-c3-r0': {
    primary: 'F15',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F15'
  },
  'lh-c4-r0': {
    primary: 'F16',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F16'
  },
  'lh-c5-r0': {
    primary: 'F17',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F17'
  },
  'rh-c5-r0': {
    primary: 'F18',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F18'
  },
  'rh-c4-r0': {
    primary: 'F19',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F19'
  },
  'rh-c3-r0': {
    primary: 'Å',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-swedish',
    className: 'key-blue',
    ariaLabel: 'Å'
  },
  'rh-c2-r0': {
    primary: 'Ä',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-swedish',
    className: 'key-blue',
    ariaLabel: 'Ä'
  },
  'rh-c1-r0': {
    primary: 'ö',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-swedish',
    className: 'key-blue',
    ariaLabel: 'ö'
  },
  'rh-c0-r0': {
    primary: '⌘\n⌥\n⌃',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'key-mods',
    className: 'key-yellow',
    ariaLabel: 'command option control'
  },
  'lh-c0-r1': {
    primary: 'Q',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'Q'
  },
  'lh-c1-r1': {
    primary: 'B',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'B'
  },
  'lh-c2-r1': {
    primary: 'W',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'W'
  },
  'lh-c3-r1': {
    primary: 'F',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'F'
  },
  'lh-c4-r1': {
    primary: 'P',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'P'
  },
  'lh-c5-r1': {
    primary: 'G',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'G'
  },
  'rh-c5-r1': {
    primary: 'J',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'J'
  },
  'rh-c4-r1': {
    primary: 'L',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'L'
  },
  'rh-c3-r1': {
    primary: 'U',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'U'
  },
  'rh-c2-r1': {
    primary: 'Y',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'Y'
  },
  'rh-c1-r1': {
    primary: 'K',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'K'
  },
  'rh-c0-r1': {
    primary: 'Z',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'Z'
  },
  'lh-c0-r2': {
    primary: 'option',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌥',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌥ option'
  },
  'lh-c1-r2': {
    primary: 'A',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'A'
  },
  'lh-c2-r2': {
    primary: 'R',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'R'
  },
  'lh-c3-r2': {
    primary: 'S',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'S'
  },
  'lh-c4-r2': {
    primary: 'T',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'T'
  },
  'lh-c5-r2': {
    primary: 'D',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'D'
  },
  'rh-c5-r2': {
    primary: ':',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: ':'
  },
  'rh-c4-r2': {
    primary: 'N',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'N'
  },
  'rh-c3-r2': {
    primary: 'E',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'E'
  },
  'rh-c2-r2': {
    primary: 'I',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'I'
  },
  'rh-c1-r2': {
    primary: 'O',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'O'
  },
  'rh-c0-r2': {
    primary: 'option',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌥',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌥ option'
  },
  'lh-c0-r3': {
    primary: 'control',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌃',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌃ control'
  },
  'lh-c1-r3': {
    primary: 'command',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌘',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌘ command'
  },
  'lh-c2-r3': {
    primary: 'X',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'X'
  },
  'lh-c3-r3': {
    primary: 'C',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'C'
  },
  'lh-c4-r3': {
    primary: 'V',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'V'
  },
  'lh-c5-r3': {
    primary: '_',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '_'
  },
  'rh-c5-r3': {
    primary: ';',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: ';'
  },
  'rh-c4-r3': {
    primary: 'space',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-orange',
    ariaLabel: 'space'
  },
  'rh-c3-r3': {
    primary: 'H',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'H'
  },
  'rh-c2-r3': {
    primary: 'M',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'M'
  },
  'rh-c1-r3': {
    primary: 'command',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌘',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌘ command'
  },
  'rh-c0-r3': {
    primary: 'control',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌃',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '⌃ control'
  },
  'lh-c2-r4': {
    primary: 'esc',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-white',
    ariaLabel: 'esc'
  },
  'lh-c3-r4': {
    primary: '↑',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '↑'
  },
  'lh-c4-r4': {
    primary: '↓',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '↓'
  },
  'rh-c4-r4': {
    primary: '←',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '←'
  },
  'rh-c3-r4': {
    primary: '→',
    primarySize: 22,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-red',
    ariaLabel: '→'
  },
  'rh-c2-r4': {
    primary: 'backspace',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⌫',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-white',
    ariaLabel: '⌫ backspace'
  },
  'lh-thumb-layer': {
    primary: 'tab',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⇥',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-white',
    ariaLabel: '⇥ tab'
  },
  'lh-thumb-shift': {
    primary: 'shift',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '↑',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '↑ shift'
  },
  'lh-thumb-ctrl': {
    primary: 'layer',
    primarySize: 12,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '2',
        placement: 'top',
        size: 14
      },
      {
        text: '↑ 4',
        placement: 'bottom',
        size: 12
      }
    ],
    className: 'key-green',
    ariaLabel: '2 layer 4'
  },
  'rh-thumb-alt': {
    primary: 'layer',
    primarySize: 12,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '1',
        placement: 'top',
        size: 14
      },
      {
        text: '↑ 3',
        placement: 'bottom',
        size: 12
      }
    ],
    className: 'key-green',
    ariaLabel: '1 layer 3'
  },
  'rh-thumb-space': {
    primary: 'shift',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '↑',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-yellow',
    ariaLabel: '↑ shift'
  },
  'rh-thumb-mod': {
    primary: 'return',
    primarySize: 12,
    primaryPlacement: 'bottom',
    primaryClassName: 'label-tight',
    secondary: [
      {
        text: '⏎',
        placement: 'top',
        size: 16,
        className: 'key-home'
      }
    ],
    className: 'key-white',
    ariaLabel: '⏎ return'
  }
}

function board(
  title: string,
  description: string,
  id: string,
  assignment: Record<string, KeyAssignment>,
  centerNote?: readonly string[]
): KeyboardBoard {
  return {
    title,
    description,
    layout: createGo60Layout(id, assignment, {
      kicker: 'Go60 midGard Layout',
      layer: title,
      ...(centerNote ? { centerNote } : {})
    })
  }
}

export const version202611: KeyboardEdition = {
  id: '2026-nov',
  label: '2026 nov',
  compactPanels: false,
  homeRowModifiers: false,
  boards: [
    board('Layer 2A', 'Colemak QBZHMK - ARST NEIO', 'midgard-2a', layer2A),
    board('Layer 1A', 'Colemak QBZHMK - ARST NEIO', 'midgard-1a', layer1A),
    board('Layer 2B', 'Colemak QBZHMK - ARST NEIO', 'midgard-2b', layer2B, [
      'Hold Tab or Return to activate Shift + Layer 2.',
      'Quick access to å ä ö, Å Ä Ö, and arrow keys,',
      'plus Home, PgUp, PgDn, and End.'
    ]),
    board('Layer 1B', 'Colemak QBZHMK - ARST NEIO', 'midgard-1b', layer1B)
  ]
}
