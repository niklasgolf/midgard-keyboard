import type { KeyAssignment } from './KeyboardKey.ts'
import type { KeyboardBoard, KeyboardEdition } from './edition.ts'
import { createGo60Layout } from './go60Layout.ts'

const layer1A: Record<string, KeyAssignment> = {
  'lh-c0-r0': {
    primary: 'F1',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F1'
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
    primary: 'F12',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F12'
  },
  'lh-c0-r1': {
    primary: '`',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '`'
  },
  'lh-c1-r1': {
    primary: 'q',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'q'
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
    primary: 'esc',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-white',
    ariaLabel: 'esc'
  },
  'rh-c5-r1': {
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
    primary: 'g',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'g'
  },
  'rh-c0-r1': {
    primary: '!',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '!'
  },
  'lh-c0-r2': {
    primary: '-',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '-'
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
  'rh-c5-r2': {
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
    primary: '.',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '.'
  },
  'lh-c0-r3': {
    primary: '\'',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '\''
  },
  'lh-c1-r3': {
    primary: 'z',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'z'
  },
  'lh-c2-r3': {
    primary: 'x',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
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
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'v'
  },
  'lh-c5-r3': {
    primary: '+',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-green',
    ariaLabel: '+'
  },
  'rh-c5-r3': {
    primary: '=',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-green',
    ariaLabel: '='
  },
  'rh-c4-r3': {
    primary: 'space',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-green',
    ariaLabel: 'space'
  },
  'rh-c3-r3': {
    primary: 'd',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'd'
  },
  'rh-c2-r3': {
    primary: 'h',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'h'
  },
  'rh-c1-r3': {
    primary: 'm',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'm'
  },
  'rh-c0-r3': {
    primary: ',',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: ','
  },
  'lh-c2-r4': {
    primary: 'å',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'å'
  },
  'lh-c3-r4': {
    primary: 'ä',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'ä'
  },
  'lh-c4-r4': {
    primary: 'ö',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'ö'
  },
  'rh-c4-r4': {
    primary: 'b',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'b'
  },
  'rh-c3-r4': {
    primary: 'k',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'k'
  },
  'rh-c2-r4': {
    primary: 'j',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'j'
  },
  'lh-thumb-layer': {
    primary: 'row',
    primarySize: 20,
    primaryPlacement: 'bottom',
    primaryClassName: 'key-home-row',
    secondary: [
      {
        text: 'home',
        placement: 'top',
        size: 20,
        className: 'key-home-row'
      }
    ],
    className: 'key-yellow',
    ariaLabel: 'home row'
  },
  'lh-thumb-shift': {
    primary: '1A',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '1A'
  },
  'lh-thumb-ctrl': {
    primary: '2A',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '2A'
  },
  'rh-thumb-alt': {
    primary: '2B',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '2B'
  },
  'rh-thumb-space': {
    primary: '1B',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '1B'
  },
  'rh-thumb-mod': {
    primary: 'row',
    primarySize: 20,
    primaryPlacement: 'bottom',
    primaryClassName: 'key-home-row',
    secondary: [
      {
        text: 'home',
        placement: 'top',
        size: 20,
        className: 'key-home-row'
      }
    ],
    className: 'key-yellow',
    ariaLabel: 'home row'
  }
}

const layer2A: Record<string, KeyAssignment> = {
  'lh-c0-r0': {
    primary: 'F13',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F13'
  },
  'lh-c1-r0': {
    primary: 'F14',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F14'
  },
  'lh-c2-r0': {
    primary: 'F15',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F15'
  },
  'lh-c3-r0': {
    primary: 'F16',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F16'
  },
  'lh-c4-r0': {
    primary: 'F17',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F17'
  },
  'lh-c5-r0': {
    primary: 'F18',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F18'
  },
  'rh-c5-r0': {
    primary: 'F19',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-purple',
    ariaLabel: 'F19'
  },
  'rh-c4-r0': {
    primary: '',
    className: 'key-purple'
  },
  'rh-c3-r0': {
    primary: '',
    className: 'key-purple'
  },
  'rh-c2-r0': {
    primary: '',
    className: 'key-purple'
  },
  'rh-c1-r0': {
    primary: '',
    className: 'key-purple'
  },
  'rh-c0-r0': {
    primary: '',
    className: 'key-purple'
  },
  'lh-c0-r1': {
    primary: '`',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '`'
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
    primary: 'esc',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-white',
    ariaLabel: 'esc'
  },
  'rh-c5-r1': {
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
    primary: '!',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '!'
  },
  'lh-c0-r2': {
    primary: '-',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '-'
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
  'rh-c5-r2': {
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
    primary: '.',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '.'
  },
  'lh-c0-r3': {
    primary: '\'',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '\''
  },
  'lh-c1-r3': {
    primary: '/',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '/'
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
    primary: '+',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-green',
    ariaLabel: '+'
  },
  'rh-c5-r3': {
    primary: '=',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-green',
    ariaLabel: '='
  },
  'rh-c4-r3': {
    primary: 'space',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-green',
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
    primary: '@',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '@'
  },
  'rh-c0-r3': {
    primary: ',',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: ','
  },
  'lh-c2-r4': {
    primary: '~',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '~'
  },
  'lh-c3-r4': {
    primary: '^',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '^'
  },
  'lh-c4-r4': {
    primary: '%',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '%'
  },
  'rh-c4-r4': {
    primary: '&',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '&'
  },
  'rh-c3-r4': {
    primary: '|',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '|'
  },
  'rh-c2-r4': {
    primary: '\\',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '\\'
  },
  'lh-thumb-layer': {
    primary: 'row',
    primarySize: 20,
    primaryPlacement: 'bottom',
    primaryClassName: 'key-home-row',
    secondary: [
      {
        text: 'home',
        placement: 'top',
        size: 20,
        className: 'key-home-row'
      }
    ],
    className: 'key-yellow',
    ariaLabel: 'home row'
  },
  'lh-thumb-shift': {
    primary: '1A',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '1A'
  },
  'lh-thumb-ctrl': {
    primary: '2A',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '2A'
  },
  'rh-thumb-alt': {
    primary: '2B',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '2B'
  },
  'rh-thumb-space': {
    primary: '1B',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '1B'
  },
  'rh-thumb-mod': {
    primary: 'row',
    primarySize: 20,
    primaryPlacement: 'bottom',
    primaryClassName: 'key-home-row',
    secondary: [
      {
        text: 'home',
        placement: 'top',
        size: 20,
        className: 'key-home-row'
      }
    ],
    className: 'key-yellow',
    ariaLabel: 'home row'
  }
}

const layer1B: Record<string, KeyAssignment> = {
  'lh-c0-r0': {
    primary: '',
    className: 'key-purple',
    ariaLabel: 'Brightness Down',
    icon: 'brightness-down'
  },
  'lh-c1-r0': {
    primary: '',
    className: 'key-purple',
    ariaLabel: 'Brightness Up',
    icon: 'brightness-up'
  },
  'lh-c2-r0': {
    primary: '',
    className: 'key-purple',
    ariaLabel: 'Mission Control',
    icon: 'mission-control'
  },
  'lh-c3-r0': {
    primary: '',
    className: 'key-purple',
    ariaLabel: 'Spotlight',
    icon: 'spotlight'
  },
  'lh-c4-r0': {
    primary: '',
    className: 'key-purple',
    ariaLabel: 'Dictation',
    icon: 'dictation'
  },
  'lh-c5-r0': {
    primary: '',
    className: 'key-purple',
    ariaLabel: 'Focus',
    icon: 'focus'
  },
  'rh-c5-r0': {
    primary: '',
    className: 'key-purple',
    ariaLabel: 'Previous Track',
    icon: 'previous-track'
  },
  'rh-c4-r0': {
    primary: '',
    className: 'key-purple',
    ariaLabel: 'Play / Pause',
    icon: 'play-pause'
  },
  'rh-c3-r0': {
    primary: '',
    className: 'key-purple',
    ariaLabel: 'Next Track',
    icon: 'next-track'
  },
  'rh-c2-r0': {
    primary: '',
    className: 'key-purple',
    ariaLabel: 'Mute',
    icon: 'mute'
  },
  'rh-c1-r0': {
    primary: '',
    className: 'key-purple',
    ariaLabel: 'Volume Down',
    icon: 'volume-down'
  },
  'rh-c0-r0': {
    primary: '',
    className: 'key-purple',
    ariaLabel: 'Volume Up',
    icon: 'volume-up'
  },
  'lh-c0-r1': {
    primary: '´',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '´'
  },
  'lh-c1-r1': {
    primary: 'Q',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'Q'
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
    primary: 'esc',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-white',
    ariaLabel: 'esc'
  },
  'rh-c5-r1': {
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
    primary: 'G',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'G'
  },
  'rh-c0-r1': {
    primary: '?',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '?'
  },
  'lh-c0-r2': {
    primary: '_',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '_'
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
  'rh-c5-r2': {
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
    primary: ':',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: ':'
  },
  'lh-c0-r3': {
    primary: '"',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '"'
  },
  'lh-c1-r3': {
    primary: 'Z',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'Z'
  },
  'lh-c2-r3': {
    primary: 'X',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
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
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'V'
  },
  'lh-c5-r3': {
    primary: '+',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-green',
    ariaLabel: '+'
  },
  'rh-c5-r3': {
    primary: '=',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-green',
    ariaLabel: '='
  },
  'rh-c4-r3': {
    primary: 'space',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-green',
    ariaLabel: 'space'
  },
  'rh-c3-r3': {
    primary: 'D',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'D'
  },
  'rh-c2-r3': {
    primary: 'H',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'H'
  },
  'rh-c1-r3': {
    primary: 'M',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'M'
  },
  'rh-c0-r3': {
    primary: ';',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: ';'
  },
  'lh-c2-r4': {
    primary: 'Å',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'Å'
  },
  'lh-c3-r4': {
    primary: 'Ä',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'Ä'
  },
  'lh-c4-r4': {
    primary: 'Ö',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'Ö'
  },
  'rh-c4-r4': {
    primary: 'B',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'B'
  },
  'rh-c3-r4': {
    primary: 'K',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'K'
  },
  'rh-c2-r4': {
    primary: 'J',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-frequency',
    className: 'key-blue',
    ariaLabel: 'J'
  },
  'lh-thumb-layer': {
    primary: 'row',
    primarySize: 20,
    primaryPlacement: 'bottom',
    primaryClassName: 'key-home-row',
    secondary: [
      {
        text: 'home',
        placement: 'top',
        size: 20,
        className: 'key-home-row'
      }
    ],
    className: 'key-yellow',
    ariaLabel: 'home row'
  },
  'lh-thumb-shift': {
    primary: '1A',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '1A'
  },
  'lh-thumb-ctrl': {
    primary: '2A',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '2A'
  },
  'rh-thumb-alt': {
    primary: '2B',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '2B'
  },
  'rh-thumb-space': {
    primary: '1B',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '1B'
  },
  'rh-thumb-mod': {
    primary: 'row',
    primarySize: 20,
    primaryPlacement: 'bottom',
    primaryClassName: 'key-home-row',
    secondary: [
      {
        text: 'home',
        placement: 'top',
        size: 20,
        className: 'key-home-row'
      }
    ],
    className: 'key-yellow',
    ariaLabel: 'home row'
  }
}

const layer2B: Record<string, KeyAssignment> = {
  'lh-c0-r0': {
    primary: '',
    className: 'key-purple'
  },
  'lh-c1-r0': {
    primary: '',
    className: 'key-purple'
  },
  'lh-c2-r0': {
    primary: '',
    className: 'key-purple'
  },
  'lh-c3-r0': {
    primary: '',
    className: 'key-purple'
  },
  'lh-c4-r0': {
    primary: '',
    className: 'key-purple'
  },
  'lh-c5-r0': {
    primary: '',
    className: 'key-purple'
  },
  'rh-c5-r0': {
    primary: '',
    className: 'key-purple'
  },
  'rh-c4-r0': {
    primary: '',
    className: 'key-purple'
  },
  'rh-c3-r0': {
    primary: '',
    className: 'key-purple'
  },
  'rh-c2-r0': {
    primary: '',
    className: 'key-purple'
  },
  'rh-c1-r0': {
    primary: '',
    className: 'key-purple'
  },
  'rh-c0-r0': {
    primary: '',
    className: 'key-purple'
  },
  'lh-c0-r1': {
    primary: '—',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '—'
  },
  'lh-c1-r1': {
    primary: 'PgUp',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-blue',
    ariaLabel: 'PgUp'
  },
  'lh-c2-r1': {
    primary: 'PgDn',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-blue',
    ariaLabel: 'PgDn'
  },
  'lh-c3-r1': {
    primary: 'Home',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-blue',
    ariaLabel: 'Home'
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
    primary: 'esc',
    primarySize: 15,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-white',
    ariaLabel: 'esc'
  },
  'rh-c5-r1': {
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
  'rh-c4-r1': {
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
  'rh-c3-r1': {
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
  'rh-c2-r1': {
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
  'rh-c1-r1': {
    primary: '⌦',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: 'forward delete'
  },
  'rh-c0-r1': {
    primary: '§',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '§'
  },
  'lh-c0-r2': {
    primary: '•',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '•'
  },
  'lh-c1-r2': {
    primary: '↑',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '↑'
  },
  'lh-c2-r2': {
    primary: '↓',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '↓'
  },
  'lh-c3-r2': {
    primary: '←',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '←'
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
  'rh-c5-r2': {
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
  },
  'rh-c4-r2': {
    primary: '↑',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '↑'
  },
  'rh-c3-r2': {
    primary: '↓',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '↓'
  },
  'rh-c2-r2': {
    primary: '←',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '←'
  },
  'rh-c1-r2': {
    primary: '→',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-blue',
    ariaLabel: '→'
  },
  'rh-c0-r2': {
    primary: '°',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '°'
  },
  'lh-c0-r3': {
    primary: '‰',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '‰'
  },
  'lh-c1-r3': {
    primary: 'Z',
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
    ariaLabel: 'Command Z, Undo',
    note: 'Undo'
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
    primary: '+',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-green',
    ariaLabel: '+'
  },
  'rh-c5-r3': {
    primary: '=',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-green',
    ariaLabel: '='
  },
  'rh-c4-r3': {
    primary: 'space',
    primarySize: 14,
    primaryPlacement: 'center',
    primaryClassName: 'label-tight',
    className: 'key-green',
    ariaLabel: 'space'
  },
  'rh-c3-r3': {
    primary: 'A',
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
    ariaLabel: 'Command A, Select All',
    note: 'Select All'
  },
  'rh-c2-r3': {
    primary: 'F',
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
    ariaLabel: 'Command F, Find',
    note: 'Find'
  },
  'rh-c1-r3': {
    primary: 'Z',
    primarySize: 22,
    primaryPlacement: 'bottom',
    secondary: [
      {
        text: '⌘ ⇧',
        placement: 'top',
        size: 15
      }
    ],
    className: 'key-blue key-shortcut',
    ariaLabel: 'Command Shift Z, Redo',
    note: 'Redo'
  },
  'rh-c0-r3': {
    primary: '€',
    primarySize: 18,
    primaryPlacement: 'center',
    primaryClassName: 'key-home',
    className: 'key-orange',
    ariaLabel: '€'
  },
  'lh-c2-r4': {
    primary: '3',
    primarySize: 27,
    primaryPlacement: 'bottom',
    primaryClassName: 'key-home',
    secondary: [
      {
        text: 'mouse',
        placement: 'top',
        size: 12,
        className: 'key-mouse-word'
      }
    ],
    className: 'key-pink key-mouse',
    ariaLabel: 'Mouse 3, middle mouse button'
  },
  'lh-c3-r4': {
    primary: '2',
    primarySize: 27,
    primaryPlacement: 'bottom',
    primaryClassName: 'key-home',
    secondary: [
      {
        text: 'mouse',
        placement: 'top',
        size: 12,
        className: 'key-mouse-word'
      }
    ],
    className: 'key-pink key-mouse',
    ariaLabel: 'Mouse 2, right mouse button'
  },
  'lh-c4-r4': {
    primary: '1',
    primarySize: 27,
    primaryPlacement: 'bottom',
    primaryClassName: 'key-home',
    secondary: [
      {
        text: 'mouse',
        placement: 'top',
        size: 12,
        className: 'key-mouse-word'
      }
    ],
    className: 'key-pink key-mouse',
    ariaLabel: 'Mouse 1, left mouse button'
  },
  'rh-c4-r4': {
    primary: '0',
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
    ariaLabel: 'Command 0, Reset Zoom',
    note: 'Reset Zoom'
  },
  'rh-c3-r4': {
    primary: '+',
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
    ariaLabel: 'Command +, Zoom In',
    note: 'Zoom In'
  },
  'rh-c2-r4': {
    primary: '−',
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
    ariaLabel: 'Command −, Zoom Out',
    note: 'Zoom Out'
  },
  'lh-thumb-layer': {
    primary: 'row',
    primarySize: 20,
    primaryPlacement: 'bottom',
    primaryClassName: 'key-home-row',
    secondary: [
      {
        text: 'home',
        placement: 'top',
        size: 20,
        className: 'key-home-row'
      }
    ],
    className: 'key-yellow',
    ariaLabel: 'home row'
  },
  'lh-thumb-shift': {
    primary: '1A',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '1A'
  },
  'lh-thumb-ctrl': {
    primary: '2A',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '2A'
  },
  'rh-thumb-alt': {
    primary: '2B',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '2B'
  },
  'rh-thumb-space': {
    primary: '1B',
    primaryPlacement: 'center',
    primaryClassName: 'key-home key-fit',
    className: 'key-red',
    ariaLabel: '1B'
  },
  'rh-thumb-mod': {
    primary: 'row',
    primarySize: 20,
    primaryPlacement: 'bottom',
    primaryClassName: 'key-home-row',
    secondary: [
      {
        text: 'home',
        placement: 'top',
        size: 20,
        className: 'key-home-row'
      }
    ],
    className: 'key-yellow',
    ariaLabel: 'home row'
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

export const version202701: KeyboardEdition = {
  id: '2027-jan',
  label: '2027 jan',
  compactPanels: true,
  homeRowModifiers: true,
  yellowHomeRow: true,
  boards: [
    board('Layer 1A', 'Colemak - Original', 'midgard-1a', layer1A),
    board('Layer 2A', 'Colemak QBZHMK - ARST NEIO', 'midgard-2a', layer2A),
    board('Layer 1B', 'Colemak - Original', 'midgard-1b', layer1B),
    board('Layer 2B', 'Colemak QBZHMK - ARST NEIO', 'midgard-2b', layer2B)
  ]
}
