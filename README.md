# midGard Keyboard System

## Introduction

midGard Keyboard System is a custom keyboard layout and visual keyboard system designed around ergonomic priorities, efficient finger usage, programming workflows, and the Go60 keyboard.

The current edition is **January 2027**, named **Colemak RSAT EIO**. The layout draws inspiration from Colemak, but it is an independent design. midGard is not an official Colemak project and is not an officially endorsed Colemak variant.

> The keyboard design is under active development. Its ergonomic benefits are design objectives, not clinically demonstrated results.

## Current layout

January 2027 alphabetic arrangement:

```text
Q F W P       L U Y K
R S A T       ␣ E I O
Z X V C       N H D J
  Å Ä Ö       M G B
```

`␣` represents Space.

**RSAT EIO** names the home-row letters:

- **RSAT** — the four left-hand home-row letters: R, S, A, T
- **EIO** — the three right-hand home-row letters beside Space: E, I, O

Swedish letters Å, Ä, and Ö have dedicated positions on the extra lower row of the left hand.

## Design advantages

These are theoretically motivated design objectives. They have not yet been confirmed by physical typing tests.

1. **Outer-finger protection.** The left little finger types Q, R, and Z. A, which is more frequent than R in typical English text, is no longer on that finger.
2. **Progressive finger workload distribution.** The intended left-hand progression is little < ring < middle < index.
3. **Strong index-finger placement of T and C.** Both letters sit on the left index finger.
4. **Central middle-finger placement of A.** A occupies the left middle-finger home position.
5. **Intelligent distribution of infrequently used letters.** Q, Z, X, J, and K remain on more peripheral positions.

## Four-layer architecture

The January 2027 edition uses four layers, shown together on the main page:

| Layer | Purpose |
| --- | --- |
| **Layer 1A** | Lowercase alphabetic typing |
| **Layer 1B** | Uppercase alphabetic typing |
| **Layer 2A** | Numbers, symbols, and F1–F12 |
| **Layer 2B** | Navigation, editing shortcuts, mouse controls, and media/system keys |

Thumb keys select the layers: **1A**, **2A**, **2B**, and **1B**. The two outer thumb keys are **Home Row** modifiers.

## Home Row Modifiers

Holding a Home Row thumb key temporarily turns the corresponding home-row positions into modifiers. Releasing the thumb restores the normal letters.

On the left hand, the physical home-row seats become Control, Option, Shift, and Command. The key below the inner home-row seat becomes a combined Command + Option + Control assignment. The right hand uses the mirrored modifier order. The purpose is to keep the hands close to their normal typing positions while using shortcuts.

## Visual keyboard application

This repository is a Vite + TypeScript website that visualizes the Go60 midGard system. It is a display and comparison tool. It does not send operating-system keystrokes.

The site can:

- Visualize the complete keyboard system
- Display the four layers simultaneously
- Compare the November 2026, December 2026, and January 2027 editions
- Compare the midGard alphabetic layout with other Colemak arrangements
- Demonstrate the Home Row Modifier system

January 2027 is the default edition.

## Version history

| Edition | Role | Distinguishing traits |
| --- | --- | --- |
| **November 2026** | Original edition | Colemak-DH-style letters, including B and G on the left and J on the right. Space is not on the right index-finger home position. Swedish letters appear on the top rows. F13–F19 are present. Compact panels and the Home Row Modifiers panel are not used. |
| **December 2026** | ARST edition | Shares the later four-layer architecture with January, including Space on the right-hand home row. Left-hand letters remain the Colemak-inspired ARST arrangement: `Q W F P` / `A R S T` / `Z X C V`. |
| **January 2027** | Current RSAT edition | Left-hand letters are `Q F W P` / `R S A T` / `Z X V C`. Captions read `Colemak RSAT EIO`. |

December and January share the same right-hand letters, Layer 2 assignments, Home Row Modifiers, compact panels, and yellow home-row highlighting. They differ in the left-hand alphabetic arrangement and in the January captions.

## Getting started

Requires Node.js and npm.

```bash
npm install
npm run dev
```

The development server is provided by Vite. Open the local URL printed in the terminal.

Production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project structure

```text
midgard-keyboard/
├── index.html
├── package.json
├── tsconfig.json
├── public/favicon.svg
├── documentation/
│   └── design-rationale.md
└── src/
    ├── main.ts
    ├── style.css
    └── keyboard/
        ├── Keyboard.ts
        ├── KeyboardKey.ts
        ├── HomeRowModifiersPanel.ts
        ├── colemakVersions.ts
        ├── edition.ts
        ├── go60Layout.ts
        ├── systemIcons.ts
        ├── versions.ts
        ├── version-2026-11.ts
        ├── version-2026-12.ts
        └── version-2027-01.ts
```

Each edition is stored in its own version file. Geometry lives in `go60Layout.ts`. The version files store assignments only.

## Further reading

The design decisions, evolution, and architecture of the system are documented in [documentation/design-rationale.md](documentation/design-rationale.md).

## Development status

midGard Keyboard System is under active development. The current RSAT arrangement is a multi-objective design compromise. Letter-frequency and layout analysis can inform that design, but they do not replace physical typing tests.

This project does not claim clinically demonstrated benefits, guaranteed pain reduction, or scientifically validated superiority over other layouts.

No software license file is included in this repository.
