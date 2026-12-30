
# midGard Keyboard System — Design Philosophy and Rationale

**Current edition:** January 2027  
**Layout:** Colemak RSAT EIO  
**Last updated:** December 30, 2026

> Protect the outer fingers. Empower the inner fingers.

---

## Introduction

This document records the reasoning behind midGard Keyboard System. It explains what was decided, why those decisions were made, which alternatives were considered, and which compromises were accepted.

The current edition is January 2027, named Colemak RSAT EIO. midGard draws inspiration from Colemak. It is not an official Colemak project and is not an officially endorsed Colemak variant.

The document distinguishes five kinds of statement:

- **Implemented properties** — what the current source code actually does.
- **Documented design decisions** — choices recorded for this project.
- **Theoretical ergonomic benefits** — intended advantages that remain unproven in physical use.
- **Accepted compromises** — costs that were taken on deliberately.
- **Future hypotheses** — questions that still require typing tests.

No physical validation results are available. Nothing in this document should be read as a claim that midGard prevents pain, eliminates injury, or has been scientifically proven superior to other layouts.

## Table of contents

1. [Origins and Colemak heritage](#chapter-1--origins-and-colemak-heritage)
2. [Fundamental ergonomic philosophy](#chapter-2--fundamental-ergonomic-philosophy)
3. [Little-finger protection](#chapter-3--little-finger-protection)
4. [Progressive finger workload](#chapter-4--progressive-finger-workload)
5. [Evolution of the home row](#chapter-5--evolution-of-the-home-row)
6. [Upper-row optimization: QFWP](#chapter-6--upper-row-optimization-qfwp)
7. [Lower-row optimization: ZXVC](#chapter-7--lower-row-optimization-zxvc)
8. [Same-finger bigrams and accepted conflicts](#chapter-8--same-finger-bigrams-and-accepted-conflicts)
9. [Inward rolls and finger adjacency](#chapter-9--inward-rolls-and-finger-adjacency)
10. [Space on the home row](#chapter-10--space-on-the-home-row)
11. [Right-hand letter arrangement](#chapter-11--right-hand-letter-arrangement)
12. [Swedish letter placement](#chapter-12--swedish-letter-placement)
13. [Four-layer architecture](#chapter-13--four-layer-architecture)
14. [Home Row Modifiers](#chapter-14--home-row-modifiers)
15. [Navigation and inverted-T arrow clusters](#chapter-15--navigation-and-inverted-t-arrow-clusters)
16. [Editing shortcuts and programming considerations](#chapter-16--editing-shortcuts-and-programming-considerations)
17. [Function and media keys](#chapter-17--function-and-media-keys)
18. [Color system and visual communication](#chapter-18--color-system-and-visual-communication)
19. [Known compromises and accepted disadvantages](#chapter-19--known-compromises-and-accepted-disadvantages)
20. [Future physical testing and improvements](#chapter-20--future-physical-testing-and-improvements)

---

## Chapter 1 — Origins and Colemak heritage

midGard draws inspiration from Colemak and from Colemak-DH-style arrangements. It does not treat those layouts as a specification that must be copied. The project uses Colemak as a reference point while pursuing its own ergonomic and architectural priorities.

Historical QWERTY compatibility is not an absolute requirement. Familiar positions are desirable when they can be retained without compromising more important objectives. When a familiar position conflicts with little-finger protection, workload distribution, or the placement of frequent letters, the project has been willing to move the letter.

The visual application makes that relationship explicit. The Colemak Versions page shows three arrangements:

- The current midGard alphabetic layout.
- A Colemak-DH-style MGB-V reference.
- Original Colemak.

Those reference layouts remain available for comparison. midGard is not presented as an official Colemak variant.

The January 2027 name **Colemak RSAT EIO** records both the heritage and the departure. The layout still uses a Colemak-like right-hand vowel cluster, E I O, while the left-hand home row is RSAT rather than ARST.

### Current alphabetic arrangement

```text
Q F W P       L U Y K
R S A T       ␣ E I O
Z X V C       N H D J
  Å Ä Ö       M G B
```

The symbol ␣ represents Space.

The name RSAT EIO describes the alphabetic characters occupying the eight primary home-row positions, with Space occupying the remaining position.

---

## Chapter 2 — Fundamental ergonomic philosophy

The central design principle is:

> Not all fingers are equal, and not all same-finger conflicts have the same physical cost.

The project prioritizes:

1. Protecting the little finger.
2. Reducing unnecessary workload on the ring finger.
3. Assigning frequent letters to comfortable home-row positions.
4. Distributing workload progressively across the fingers.
5. Reducing costly finger movements and conflicts.
6. Encouraging natural inward and adjacent-finger movements.
7. Preserving familiar positions when compatible with the preceding objectives.

This is a design philosophy informed by typing mechanics and personal ergonomic preferences. It is not a scientifically validated universal ranking of finger capabilities.

Finger strength, independence, dexterity, fatigue, and comfort are related, but they are not the same property. A finger that can produce force is not automatically the best finger for repeated precise movements, and a theoretically cheaper transition is not automatically more comfortable for every typist.

### Anatomical prioritization

The little finger receives particular attention because reducing its workload is an important personal ergonomic objective behind midGard.

The ring finger is considered a more capable alternative to the little finger, but the project ultimately seeks to distribute a greater proportion of typing responsibility towards the middle and index fingers.

The project therefore does not seek an equal workload across all fingers. Instead, it seeks an intentionally unequal distribution that reflects the intended capabilities and responsibilities of each finger.

### Multi-objective optimization

A keyboard layout cannot be evaluated adequately using only one metric.

A layout with fewer same-finger bigrams may still assign an undesirable amount of work to the little finger. Conversely, a layout with more same-finger bigrams may distribute its overall workload in a way that better matches the user's preferences.

The philosophy therefore guides trade-offs. It does not produce a single score that can declare one layout universally best.

---

## Chapter 3 — Little-finger protection

Moving A away from the left little finger became one of the most important design decisions in the later midGard editions.

Original Colemak uses ARST on the left home row. In that arrangement the left little finger types A, a frequent English letter, together with Q and Z.

midGard experiments explored alternatives that place R on the little finger and move A to another finger.

A is considerably more frequent than R in typical English text. Using the conventional Lewand English letter-frequency table cited later in this document, A is about 8.17% of English alphabetic characters and R is about 5.99%.

That comparison is a frequency observation, not a measurement of physical effort.

### Original Colemak little-finger column

```text
Q
A
Z
```

### midGard little-finger column

```text
Q
R
Z
```

Q and Z are infrequently used letters.

Using the same English frequency table for both arrangements:

| Arrangement | Letter family | Workload |
| --- | --- | ---: |
| Original Colemak | Q A Z | 8.336% |
| midGard RSAT | Q R Z | 6.156% |

The difference is 2.180 percentage points.

The relative reduction is:

```text
(8.336 - 6.156) / 8.336 × 100 ≈ 26.2%
```

This represents an approximately 26.2% reduction in estimated English alphabetic workload for the left little finger.

### Why moving A matters

The most important objective was not necessarily to find the mathematically optimal position for A.

The first priority was to remove A from the little finger.

Moving A to the ring finger, middle finger, or index finger was considered preferable from the perspective of that particular design objective.

This distinction allowed the project to explore several alternatives without losing sight of its central ergonomic priority.

This decision is about reducing estimated load on a finger that many typists find less independent and more easily fatigued. It is not a claim that the layout prevents injuries or eliminates pain.

Individual comfort can differ, and physical testing is still required.

---

## Chapter 4 — Progressive finger workload

The current RSAT finger families on the left hand are:

| Finger | Letter family |
| --- | --- |
| Little | Q R Z |
| Ring | F S X |
| Middle | W A V |
| Index | P T C |

These families are intended to distribute frequent and infrequent letters so that estimated English letter workload increases towards the inner fingers.

The intended workload progression is:

```text
Little < Ring < Middle < Index
```

### Frequency source and assumptions

The calculation below uses the conventional English letter-frequency table associated with Robert Lewand, *Cryptological Mathematics* (2000), as reproduced by secondary sources including the Wikipedia article "Letter frequency" and the Emory University mathematics page "Letter Frequencies in English".

| Letter | Frequency (%) | Letter | Frequency (%) |
| --- | ---: | --- | ---: |
| A | 8.167 | N | 6.749 |
| B | 1.492 | O | 7.507 |
| C | 2.782 | P | 1.929 |
| D | 4.253 | Q | 0.095 |
| E | 12.702 | R | 5.987 |
| F | 2.228 | S | 6.327 |
| G | 2.015 | T | 9.056 |
| H | 6.094 | U | 2.758 |
| I | 6.966 | V | 0.978 |
| J | 0.153 | W | 2.360 |
| K | 0.772 | X | 0.150 |
| L | 4.025 | Y | 1.974 |
| M | 2.406 | Z | 0.074 |

These figures are percentages of English alphabetic characters. They are not percentages of all keystrokes.

### Calculation method

The estimated workload of each finger is calculated by adding the frequencies of all English letters assigned to that finger.

For example, the RSAT little-finger workload is:

```text
Q + R + Z

0.095 + 5.987 + 0.074 = 6.156%
```

This method makes the calculations reproducible using the frequency table above.

### Calculated RSAT workloads

| Finger | Letters | Approximate workload |
| --- | --- | ---: |
| Little | Q + R + Z | 6.156% |
| Ring | F + S + X | 8.705% |
| Middle | W + A + V | 11.505% |
| Index | P + T + C | 13.767% |
| Total | All left-hand English letters | 40.133% |

The intended progression holds:

```text
6.156 < 8.705 < 11.505 < 13.767
```

### Comparison of the four principal layouts

The four principal arrangements investigated during the December 2026 design process were ARST, RSTA, RAST, and RSAT.

Their finger families are:

| Layout | Little | Ring | Middle | Index |
| --- | --- | --- | --- | --- |
| ARST | QAZ | WRX | FSC | PTV |
| RSTA | QRZ | WSC | PTV | FAX |
| RAST | QRZ | FAX | WSC | PTV |
| RSAT | QRZ | FSX | WAV | PTC |

Using the same frequency table and calculation method for every arrangement:

| Layout | Little | Ring | Middle | Index |
| --- | ---: | ---: | ---: | ---: |
| ARST | 8.336% | 8.497% | 11.337% | 11.963% |
| RSTA | 6.156% | 11.469% | 11.963% | 10.545% |
| RAST | 6.156% | 10.545% | 11.469% | 11.963% |
| RSAT | 6.156% | 8.705% | 11.505% | 13.767% |

All four arrangements contain the same twelve English letters. Consequently, the total estimated left-hand alphabetic workload remains 40.133%.

What changes is the distribution of that workload.

### ARST compared with RSAT

| Finger | ARST | RSAT | Difference |
| --- | ---: | ---: | ---: |
| Little | 8.336% | 6.156% | -2.180 |
| Ring | 8.497% | 8.705% | +0.208 |
| Middle | 11.337% | 11.505% | +0.168 |
| Index | 11.963% | 13.767% | +1.804 |

Differences are expressed in percentage points.

The primary achievement is the reduction of little-finger workload, while the ring and middle fingers retain workloads close to those of ARST.

The index finger receives most of the redistributed workload.

### RAST compared with RSAT

| Finger | RAST | RSAT | Difference |
| --- | ---: | ---: | ---: |
| Little | 6.156% | 6.156% | 0.000 |
| Ring | 10.545% | 8.705% | -1.840 |
| Middle | 11.469% | 11.505% | +0.036 |
| Index | 11.963% | 13.767% | +1.804 |

The relative reduction in ring-finger workload is:

```text
(10.545 - 8.705) / 10.545 × 100 ≈ 17.4%
```

RSAT therefore reduces estimated ring-finger workload by approximately 17.4% compared with RAST, while preserving the little-finger improvement.

The middle-finger workload remains almost unchanged.

Most of the redistributed work is assigned to the index finger.

### Combined outer-finger workload

The combined workload of the little and ring fingers is particularly relevant to the midGard design philosophy.

| Layout | Little + Ring |
| --- | ---: |
| ARST | 16.833% |
| RSTA | 17.625% |
| RAST | 16.701% |
| RSAT | 14.861% |

Compared with ARST, RSAT reduces combined outer-finger alphabetic workload by approximately 11.7%.

Compared with RAST, RSAT reduces combined outer-finger alphabetic workload by approximately 11.0%.

Among these four arrangements, RSAT produces the lowest combined outer-finger workload.

### Interpretation

The progression from ARST to RSAT was not simply an attempt to reduce the workload of one finger.

It became an attempt to redistribute responsibility away from both outer fingers and towards the inner fingers.

This is one of the principal reasons RSAT was selected over RAST.

The calculated workload distribution supports that design objective. It does not establish that RSAT will necessarily be more comfortable in physical use.

### Limitations

This calculation excludes:

- Space.
- Punctuation.
- Modifiers.
- Numbers and symbols.
- Navigation and editing commands.
- Swedish letters Å, Ä, and Ö.

It also excludes the right hand, where Space itself adds a large additional load to the right index finger.

Letter frequency is not the same as effort, travel distance, or comfort. Different corpora produce slightly different percentages.

The numbers above are therefore approximate English alphabetic estimates, not a complete model of typing work.

---

## Chapter 5 — Evolution of the home row

The left-hand arrangements below are the principal alphabetic layouts considered in the later midGard work.

Each diagram shows the English letter block only.

### Original Colemak-inspired ARST

```text
Q W F P
A R S T
Z X C V
```

This is the familiar four-column Colemak left-hand block.

It preserves traditional ZXCV positions and a well-known home row. Its cost, from the midGard point of view, is that A sits on the little finger.

December 2026 preserves this ARST left hand inside the later four-layer architecture.

### Optimized RSTA

```text
Q W P F
R S T A
Z C V X
```

RSTA moved A to the index finger and placed R on the little finger.

That protected the little finger relative to ARST, but it also moved A onto the index finger and disturbed the traditional ZXCV positions.

The upper and lower rows were rearranged to explore more suitable same-finger letter combinations.

Although RSTA achieved the primary objective of moving A away from the little finger, its workload distribution did not follow the desired progressive pattern across the four fingers.

### Optimized RAST

```text
Q F W P
R A S T
Z X C V
```

RAST restored traditional ZXCV and distributed the same English same-finger letter groups as the optimized RSTA arrangement across different fingers.

A moved to the ring finger.

The arrangement remained a strong competitor, especially for home-row adjacency, progressive workload distribution, and compatibility with traditional editing positions.

Compared with the original four-column Colemak block, RAST required only two swaps:

- W ↔ F
- A ↔ R

This was an attractive design because relatively small changes achieved the important objective of reducing little-finger workload.

### Current RSAT

```text
Q F W P
R S A T
Z X V C
```

RSAT deliberately places A on the middle finger and T and C on the index finger, while reducing ring-finger workload relative to RAST.

Compared with RAST, the additional changes are:

- A ↔ S
- C ↔ V

The resulting layout changes seven letter positions relative to the original four-column Colemak block.

### Evolution of the design priorities

The initial priority was to remove A from the little finger.

The subsequent investigations considered whether A should occupy the ring, middle, or index finger, and how the remaining letters should be distributed around that decision.

A second important objective emerged: placing C on the index finger.

The final decision is a multi-objective compromise.

It is not simply the selection of the layout with the lowest unweighted same-finger bigram score.

Workload distribution, little-finger protection, ring-finger protection, and the placement of A, T, and C were treated as more important than preserving every traditional position or minimizing every conflict.

---

## Chapter 6 — Upper-row optimization: QFWP

Q remains fixed on the little finger.

The remaining upper-row letters F, W, and P have six possible permutations:

```text
FWP
FPW
WFP
WPF
PFW
PWF
```

The current upper row is:

```text
Q F W P
```

Its purpose is to create the following finger families together with the selected home and lower rows:

- QRZ
- FSX
- WAV
- PTC

The upper row was chosen in relation to the home and lower rows. It was not treated as an independent three-letter puzzle.

### Comparison with original Colemak

In the original four-column Colemak block, the upper row is:

```text
Q W F P
```

W occupies the ring-finger column, F occupies the middle-finger column, and P occupies the index-finger column.

In QFWP, F moves to the ring finger and W moves to the middle finger.

P remains on the index finger.

That exchange is part of the FSX and WAV families, not an isolated swap.

### Why QFWP is attractive

The resulting arrangement separates W and S onto different fingers.

It also keeps F and A on different fingers, while P remains separated from A.

These are useful properties of the current arrangement, although their quantitative importance depends on the text being typed.

The selection of QFWP must therefore be understood in relation to both RSAT and ZXVC.

This document does not claim that QFWP is a globally proven mathematical optimum.

No reproducible exhaustive search with a documented dataset is stored in this repository.

---

## Chapter 7 — Lower-row optimization: ZXVC

The current lower row is:

```text
Z X V C
```

Z remains on the little finger.

X, an infrequently used letter, remains on the ring finger.

V moves to the middle finger.

C moves to the index finger.

Moving C towards a stronger and more dexterous finger became an important design objective.

C is more frequent than V in the Lewand table used above: about 2.78% versus about 0.98% of English alphabetic characters.

| Letter | Frequency |
| --- | ---: |
| C | 2.782% |
| V | 0.978% |

C occurs approximately 2.84 times as frequently as V in this table.

Assigning C to the index finger and V to the middle finger is therefore consistent with the intended progressive workload distribution.

### Compatibility with traditional positions

The current design preserves the original Z and X positions and exchanges C and V.

That is an accepted loss of the traditional C and V positions.

The dedicated editing shortcuts on Layer 2B reduce the practical importance of preserving those original alphabetic positions.

Undo, Cut, Copy, and Paste remain available as Command shortcuts on Layer 2B, independent of where C and V sit on the alphabetic layers.

This separation between alphabetic typing and editing commands allows the alphabetic layout to be optimized according to different priorities.

---

## Chapter 8 — Same-finger bigrams and accepted conflicts

A same-finger bigram is a sequence of two consecutive letters assigned to the same finger.

In layout analysis, repeated presses of the same key are often treated separately from transitions between different keys assigned to the same finger.

Frequent same-finger transitions can be undesirable because the same finger must leave one key and find another without help from a neighbouring finger.

Several different measures are easy to confuse:

- **Raw same-finger bigram frequency** counts how often two different letters assigned to one finger occur in succession.
- **Finger-weighted ergonomic cost** treats the same transition as more expensive on some fingers than on others.
- **Physical travel distance** depends on whether the two keys are neighbours or require a longer reach.
- **Individual finger independence** affects how easily a finger can make that movement.
- **Repeated-letter movements** are a special case, because the finger stays on the same key.

### Accepted CT and TC conflicts

The current RSAT arrangement assigns both T and C to the left index finger.

Examples of words containing CT include:

- act
- fact
- active
- action
- function
- object
- select
- correct
- structure

TC occurs in words such as:

- watch
- match
- catch
- switch

These transitions require the index finger to move between neighbouring vertical key positions.

### Accepted AV and VA conflicts

A and V occupy the middle-finger column.

Examples of words containing AV include:

- have
- save
- average
- available
- travel
- behaviour

Examples containing VA include:

- value
- variable
- valid
- evaluate

These transitions require the middle finger to move between neighbouring vertical key positions.

### Why these conflicts were accepted

The project accepts these conflicts because:

- They occur on the two inner fingers.
- The affected letter pairs occupy neighbouring vertical positions.
- Their potential cost is considered an acceptable trade-off for reducing outer-finger workload.
- C is deliberately assigned to the index finger.
- A is deliberately assigned to the middle-finger home position.

Stronger fingers do not eliminate the cost of same-finger transitions.

CT and AV remain real costs. They were accepted, not declared harmless.

### Other same-finger letter combinations

The current layout contains four left-hand English letter families:

```text
QRZ
FSX
WAV
PTC
```

Consequently, CT and AV are not the only possible same-finger transitions.

For example, WA and AW also belong to the middle-finger family, while PT and TP belong to the index-finger family.

A complete assessment must consider all ordered letter pairs, weighted by their frequency in an appropriate corpus.

The project emphasizes CT and AV because these were important trade-offs in the final design discussion, not because they constitute an exhaustive analysis.

### Permutation experiments

The project previously investigated multiple combinations of upper and lower rows, including six-by-six permutation experiments.

With Q and Z fixed, there are six permutations of the three remaining upper-row letters and six permutations of the three remaining lower-row letters.

For a fixed home-row arrangement, this produces:

```text
6 × 6 = 36 combinations
```

These experiments helped explore the relationship between home-row placement and the surrounding letter families.

The discussions used heuristic scores.

The original methodology and calculation are not stored in this repository, so those numerical conflict scores are not reproduced here as established facts.

A future reproducible analyzer should distinguish between raw conflict frequency and finger-weighted conflict cost.

---

## Chapter 9 — Inward rolls and finger adjacency

Typing movements can be described in several ways:

- **Inward movements** travel towards the index finger and thumb side of the hand.
- **Outward movements** travel towards the little-finger side of the hand.
- **Adjacent-finger transitions** move from one finger to a neighbouring finger.
- **Skipped-finger transitions** move across an intervening finger.
- **Directional bigrams** describe a two-letter movement.
- **Rolls** are longer multi-letter sequences that continue in a consistent direction.

These categories are useful for design discussion. They are not, by themselves, a complete comfort model.

### Adjacent inward movements

On RSAT, AT and AC are adjacent inward movements on the left hand:

- A is on the middle finger.
- T is on the index-finger home position.
- C is below T on the index finger.

AT combines two adjacent home-row positions.

AC combines adjacent fingers with a vertical difference between their key positions.

That adjacency is one of the intended benefits of placing A on the middle finger and T and C on the index finger.

SA is another adjacent inward home-row transition.

The reverse sequences TA, CA, and AS are outward transitions.

### Longer rolls

The sequence RSA forms an inward progression across the little, ring, and middle fingers.

The sequence SAT forms an inward progression across the ring, middle, and index fingers.

These are structural properties of the layout.

Their practical importance depends on how frequently the corresponding sequences occur in real text.

### Comparison with RAST

The previous RAST arrangement remains a strong competitor in terms of home-row adjacency and movement efficiency.

In RAST, A sat on the ring finger and S on the middle finger, which also creates useful neighbouring relationships.

RAST offers a different balance between inward movements, outward movements, same-finger transitions, and workload distribution.

The decision to prefer RSAT prioritizes workload distribution and the placement of A, T, and C.

This document does not present roll percentages. No reproducible roll analysis is stored in the repository.

---

## Chapter 10 — Space on the home row

January 2027 places Space on the right index-finger home position:

```text
␣ E I O
```

Space is one of the most frequently used characters in ordinary text.

Its exact frequency depends on the language, corpus, and whether punctuation and other characters are included in the calculation.

midGard treats Space as a central typing character rather than automatically assigning it to a thumb key.

### Intended benefits

- Easy access from the home row.
- Reduced need for finger travel.
- Freeing thumb positions for layer switching and modifiers.
- Consistent Space placement across all four layers.

### Potential disadvantages

The right index finger is responsible for Space as well as the letters L, N, and M in the intended four-column alphabetic mapping.

Assigning Space to this finger therefore adds a considerable amount of work beyond its alphabetic responsibilities.

The left index finger separately carries the letters P, T, and C.

The workload of these two fingers must be considered independently.

Home-row Space also requires relearning established typing habits, especially for anyone accustomed to a thumb Space.

A thumb-based Space arrangement may distribute workload more effectively for some typists.

The project deliberately chooses home-row Space to explore its accessibility and the architectural advantages of freeing the thumb keys.

This is an implemented property of December 2026 and January 2027.

November 2026 does not place Space on that home-row seat.

---

## Chapter 11 — Right-hand letter arrangement

The current right-hand alphabetic layout is:

```text
L U Y K
␣ E I O
N H D J
M G B
```

### Implemented properties

- E, I, and O occupy the three right-hand home-row seats beside Space.
- Space occupies the right index-finger home position.
- N, H, and D sit immediately below the home row.
- L, U, Y, K, J, M, G, and B occupy the remaining letter positions.
- K, J, and B use the red infrequent-letter coloring.

### Intended alphabetic finger families

| Finger | Letters |
| --- | --- |
| Index | L N M |
| Middle | U E H G |
| Ring | Y I D B |
| Little | K O J |

Space is additionally assigned to the index finger.

Using the English letter-frequency table in Chapter 4:

| Finger | Alphabetic workload |
| --- | ---: |
| Index | 13.180% |
| Middle | 23.569% |
| Ring | 14.685% |
| Little | 8.432% |
| Total | 59.866% |

These figures exclude Space and all non-alphabetic characters.

The small difference between the combined left-hand and right-hand totals and exactly 100% results from rounding in the source frequency table.

### Documented design decisions

The current edition places E, I, and O on the home row and Space on the index-finger home position.

Those placements are documented decisions, not merely observations.

### Interpretations and limits

The positions of N, H, and D immediately below the home row keep three common consonants close to the resting position.

The placement of K, J, and B is consistent with their lower English frequency.

Those statements are reasonable interpretations of the current arrangement.

A complete historical rationale for every right-hand letter swap is not recorded in the repository, and this document does not invent one.

The right-hand arrangement is already implemented and was required to remain unchanged during the RSAT update.

The progressive workload analysis that motivated RSAT concerns the left hand. It should not be interpreted as evidence that the right hand follows the same workload progression.

A complete bilateral workload analysis, including Space, remains an important future investigation.

---

## Chapter 12 — Swedish letter placement

Å, Ä, and Ö have dedicated positions on the additional lower row of the left hand:

```text
  Å Ä Ö
```

This provides direct access to Swedish letters without requiring a separate language layer.

On the main keyboard page they use orange letter coloring.

The primary alphabetic optimization has focused on English, particularly because of programming and international communication.

Swedish-language optimization remains a potential future investigation.

The current English letter-frequency calculations exclude Å, Ä, and Ö for that reason.

The placement of these letters will affect the actual workload of the ring, middle, and index fingers when typing Swedish.

November 2026 placed Swedish letters differently, including positions on the top rows.

December 2026 and January 2027 share the current lower-row placement.

---

## Chapter 13 — Four-layer architecture

January 2027 uses four layers.

| Layer | Implemented purpose |
| --- | --- |
| Layer 1A | Lowercase alphabetic typing, with a small set of punctuation keys |
| Layer 1B | Uppercase alphabetic typing, with the corresponding shifted punctuation |
| Layer 2A | Numbers, symbols, and F1–F12 |
| Layer 2B | Navigation, editing, mouse controls, zoom, and media/system keys |

The four layers are displayed simultaneously on the main page.

Layer 1A and Layer 1B share the same letter positions. Layer 1B is the uppercase counterpart of Layer 1A.

Uppercase letters have a dedicated alphabetic layer so that the lowercase layer can remain a simple typing surface.

The website visualizes the layers; it does not implement firmware-level hold-to-shift behaviour.

### Thumb assignments

Thumb assignments on the January edition are:

| Thumb key | Assignment |
| --- | --- |
| Left outer | Home Row |
| Left middle | 1A |
| Left inner | 2A |
| Right inner | 2B |
| Right middle | 1B |
| Right outer | Home Row |

The same layer and Home Row thumb labels appear on all four January boards.

Space is not a thumb key in this edition.

### Separation of responsibilities

The four-layer architecture separates several fundamentally different activities:

- Alphabetic writing.
- Uppercase writing.
- Numeric and symbolic input.
- Navigation and editing.

This separation allows each layer to be designed according to its own functional requirements.

It also reduces the need to preserve conventional alphabetic positions merely because they are associated with familiar operating-system shortcuts.

---

## Chapter 14 — Home Row Modifiers

December 2026 and January 2027 include a Home Row Modifiers panel.

November 2026 does not.

Holding a Home Row thumb key temporarily turns the corresponding home-row positions into modifier keys.

Releasing the thumb restores the normal layer.

### Left hand

Idle January letters:

```text
r s a t
      c
```

Physical modifier assignments while the left thumb is held:

| Physical seat | Modifier |
| --- | --- |
| Outer home-row seat | Control |
| Next seat | Option |
| Next seat | Shift |
| Inner home-row seat | Command |
| Seat below the inner home-row seat | Command + Option + Control |

### Right hand

Idle January keys:

```text
space e i o
n
```

Physical modifier assignments while the right thumb is held:

| Physical seat | Modifier |
| --- | --- |
| Space seat | Command |
| E seat | Shift |
| I seat | Option |
| O seat | Control |
| N seat | Command + Option + Control |

### Design rationale

The intended benefit is to keep the hands close to their normal typing positions when using keyboard shortcuts.

The modifier assignments are associated with physical positions rather than particular alphabetic letters.

Consequently, the alphabetic layout can evolve without requiring the modifier architecture to be redesigned.

The panel is a demonstration of that idea.

The website does not send modifier events to the operating system.

The idle letters come from Layer 1A, so January shows RSAT and C, while December continues to show ARST and V.

---

## Chapter 15 — Navigation and inverted-T arrow clusters

Layer 2B uses familiar inverted-T arrow arrangements.

Recognizable spatial relationships are intended to make navigation easier to remember than an arbitrary cluster of arrows.

### Left-hand cluster

```text
PgUp  Home  ↑  End
PgDn  ←     ↓  →
```

The left hand therefore combines an inverted T with Home, End, Page Up, and Page Down.

### Right-hand cluster

```text
␣  ↑  ⌘A  ⌘F
←  ↓  →   ⌘⇧Z
```

The right-hand arrows form a second inverted T: Up on the home row, with Left, Down, and Right on the row below.

Space remains on the home-row index position on this layer as well.

### Design rationale

The presence of two navigation clusters provides access to familiar directional arrangements on either hand.

The design preserves the conventional spatial relationship between the four arrow directions.

Rather than introducing a new directional convention, midGard uses an arrangement that many computer users already recognize.

These positions are implemented in `src/keyboard/version-2027-01.ts`.

December 2026 uses the same Layer 2B navigation layout.

---

## Chapter 16 — Editing shortcuts and programming considerations

Layer 2B provides dedicated editing shortcuts:

| Shortcut | Implemented assignment |
| --- | --- |
| Undo | Command Z |
| Cut | Command X |
| Copy | Command C |
| Paste | Command V |
| Redo | Command Shift Z |
| Select All | Command A |
| Find | Command F |

The left-hand shortcut row is Z X C V, matching the traditional editing order even though the alphabetic lower row is now Z X V C.

That separation is one reason the alphabetic C and V positions could be exchanged.

Layer 2B also includes word and line deletion shortcuts, forward delete, and zoom controls:

- Command 0
- Command +
- Command −

### Programming symbols

Programming work depends on accessible symbols, brackets, and punctuation.

Layer 2A holds the numbers and most programming symbols.

On the January edition:

- Numbers occupy the left letter block, with 0 on the home row and 1–9 arranged above and below.
- The right-hand letter block holds `> ) } ]` on the upper row.
- The home row contains `( { [` beside Space.
- The lower row contains `< $ # @`.
- Mathematical and programming symbols include `* / - + = $ # @ & | \ ~ ^ %`.

### Persistent special keys

The inner columns keep the following keys available:

- Escape.
- Tab.
- Backspace.
- Return.
- Plus.
- Equals.

Their positions remain consistent across the four layers.

### Alphabetic optimization independent of shortcuts

Traditional keyboard layouts often preserve Z, X, C, and V because of their association with familiar editing shortcuts.

midGard retains the traditional editing order on a dedicated layer instead.

This allows alphabetic C and V to be placed according to typing priorities without abandoning the familiar shortcut arrangement.

This document describes the implemented assignments. It does not add functionality that the source does not contain.

---

## Chapter 17 — Function and media keys

January 2027 consolidates function and media/system keys on Layer 2.

### Layer 2A

The top row contains:

```text
F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12
```

### Layer 2B

The top row contains:

- Brightness down.
- Brightness up.
- Mission Control.
- Spotlight.
- Dictation.
- Focus.
- Previous track.
- Play/pause.
- Next track.
- Mute.
- Volume down.
- Volume up.

The current January edition does not include F13–F19.

November 2026 still includes those extra function keys.

The intended benefit is to keep the primary alphabetic layers visually and functionally simpler.

Layer 1A and Layer 1B can then present letters, Space, and a small set of punctuation and editing keys without also carrying the full function and media set.

---

## Chapter 18 — Color system and visual communication

The keyboard application uses background color, letter color, and highlighting as a visual language.

The CSS tokens and classes live in `src/style.css`.

### Main keyboard page

| Appearance | Meaning |
| --- | --- |
| Regular cyan alphabetic keys (`key-blue`, `#0fc5fb`) | Letters and many navigation or shortcut keys |
| Orange symbol keys (`key-orange`, `#fda62c`) | Punctuation and several symbol keys |
| White special keys (`key-white`, `#ffffff`) | Escape, Tab, Backspace, Return, and Space |
| Yellow keys (`key-yellow`, `#feff4d`) | Home Row thumb keys |
| Yellow home-row highlighting | Physical home-row finger keys on December and January |
| Red layer-switching keys (`key-red`, `#fa414c`) | Thumb keys 1A, 2A, 2B, and 1B |
| Green arithmetic keys (`key-green`, `#45e572`) | Plus and Equals on the inner columns |
| Purple keys (`key-purple`, `#8040d8`) | Empty Layer 1 top-row keys, Layer 2A function keys F1–F12, and Layer 2B media/system icons |
| Pink mouse-control keys (`key-pink`, `#ff80c0`) | Mouse 1, Mouse 2, and Mouse 3 on Layer 2B |
| Red letter coloring (`#D00000`) | Selected infrequently used letters: Q, Z, X, V, K, J, B |
| Orange letter coloring (`#FF9500`) | Swedish letters Å, Ä, Ö |

Letter colors follow the letters, not their previous positions.

On the main keyboard page, alphabetic keys keep regular cyan backgrounds even when their letter color is red or orange.

### Home-row highlighting

Yellow borders and glow identify the eight primary physical home-row finger positions.

These highlights remain associated with the physical positions even when the alphabetic arrangement changes.

This makes the home-row architecture visually consistent across editions and layers.

### Colemak Versions comparison page

The comparison page uses a related but separate color language.

Most English letters are cyan.

Some reference-layout keys use green or yellow to mark Colemak-DH or other distinctive positions.

Swedish letters sit on purple keys with orange text.

Space is purple.

### Glacier Cyan

Glacier Cyan is defined as:

```text
#93E5FA
```

It highlights the seven left-hand letters whose positions differ from original Colemak:

```text
F W
R S A
V C
```

The complete comparison is:

| Row | Original Colemak | midGard RSAT |
| --- | --- | --- |
| Upper | Q W F P | Q F W P |
| Home | A R S T | R S A T |
| Lower | Z X C V | Z X V C |

Q, P, T, Z, and X keep the regular cyan background.

V retains its red letter color on the Glacier Cyan background.

These highlights communicate the evolution of the layout.

They do not indicate a separate functional key category.

The main four-layer keyboard page continues to use regular cyan for these alphabetic keys.

---

## Chapter 19 — Known compromises and accepted disadvantages

The layout was developed through deliberate decisions.

Not every individual property is superior to every alternative.

Accepted compromises include:

- **Additional CT and AV same-finger conflicts.** These occur on the inner fingers and were accepted in exchange for lower outer-finger workload.
- **Increased workload on the left index finger.** T and C occupy the same index-finger column.
- **Increased workload on the right index finger.** Space occupies the right index-finger home position.
- **Reduced traditional shortcut-position compatibility for C and V.** The alphabetic positions changed; Layer 2B still provides dedicated Command C and Command V shortcuts.
- **Learning effort.** A custom alphabetic layout requires adaptation, especially for anyone coming from QWERTY or standard Colemak.
- **Unfamiliar placement of Space.** Home-row Space is intended to be accessible but remains unfamiliar in practice.
- **English versus Swedish typing.** The letter optimization is English-centred. Swedish letters are directly available, but Swedish text has not been the primary optimization target.
- **Limits of letter-frequency and bigram analysis.** Frequencies vary by corpus, and they do not measure comfort.
- **Difference between theoretical optimization and physical comfort.** A layout can look balanced on paper and still feel awkward in use.

### Why the compromises were accepted

The project ranked little-finger protection, progressive workload, ring-finger protection, and the placement of A, T, and C above the preservation of every familiar position.

The RSAT arrangement does not attempt to eliminate all disadvantages.

Instead, it attempts to place a greater proportion of the remaining disadvantages on fingers that are intended to carry more responsibility.

The working hypothesis is that accepting certain same-finger transitions on the middle and index fingers may be preferable to assigning a greater overall workload to the outer fingers.

This hypothesis requires physical validation.

### Five principal selling points

The following properties summarize the design philosophy of Colemak RSAT EIO.

#### 1. Outer-finger protection

The left little finger has approximately 26.2% less estimated English alphabetic workload than in the ARST arrangement.

The ring finger also has approximately 17.4% less workload than in the previously investigated RAST arrangement.

#### 2. Progressive workload distribution

The left-hand alphabetic workload increases progressively from the little finger towards the index finger:

```text
Little   6.156%
Ring     8.705%
Middle  11.505%
Index   13.767%
```

#### 3. Index-finger placement of T and C

Two important English letters occupy the index-finger column.

This deliberately assigns more responsibility to the inner fingers.

#### 4. Central middle-finger placement of A

A occupies the middle-finger home position.

This removes A from the little finger while creating useful adjacent-finger relationships with S, T, and C.

#### 5. Intelligent distribution of infrequently used letters

Q and Z occupy the little-finger column, while X occupies the ring-finger column.

These assignments help limit the alphabetic workload of the outer fingers.

### Summary of the design philosophy

> Protect the outer fingers. Empower the inner fingers.

These selling points describe implemented layout properties, reproducible frequency calculations, and theoretical ergonomic objectives.

They should not be interpreted as evidence of scientifically demonstrated comfort, speed, or injury prevention.

---

## Chapter 20 — Future physical testing and improvements

The next major stage is physical validation.

The current design objectives remain hypotheses until they are tested on the physical Go60.

### Suggested physical investigations

- Typing comfort on the physical Go60.
- Little-finger and ring-finger fatigue.
- Left and right index-finger workload.
- CT and TC transitions.
- AV and VA transitions.
- Other same-finger transitions.
- Typing speed and accuracy after adaptation.
- English prose.
- Swedish prose.
- Programming source code.
- Shortcut efficiency.
- Longer typing sessions.
- Comparison with the December ARST edition.
- Comparison with the previous January RAST arrangement.
- Comparison between thumb-based and index-finger Space.

### Adaptation period

A newly learned keyboard layout should not be evaluated exclusively through initial typing speed.

Early performance may reflect unfamiliarity rather than the long-term properties of the arrangement.

Comparisons should therefore account for adaptation and practice.

Subjective comfort, fatigue, accuracy, and speed should be recorded separately.

### Future layout analyzer

A reproducible future layout analyzer could evaluate:

- Letter frequencies.
- Same-finger bigrams.
- Finger-weighted conflicts.
- Inward and outward movements.
- Adjacent-finger movements.
- Skipped-finger movements.
- Three-letter rolls.
- Physical key travel.
- Hand alternation.
- Language-specific corpora.
- Programming-specific corpora.
- Space and punctuation frequency.
- Complete left-hand and right-hand workload.
- Thumb workload.

### Finger-weighted conflict analysis

A particularly important future investigation is the development of a finger-weighted conflict model.

Such a model could distinguish between:

- A conflict on the little finger.
- A conflict on the ring finger.
- A conflict on the middle finger.
- A conflict on the index finger.

It could also distinguish between neighbouring vertical movements and movements requiring greater physical travel.

The weights should be documented explicitly and treated as assumptions until supported by physical testing.

The analyzer should report individual metrics as well as any combined score.

A combined score should never conceal the trade-offs between competing objectives.

### Reproducibility

Future analytical experiments should record:

- The exact layout being evaluated.
- The corpus used.
- The language of the corpus.
- The frequency calculation method.
- The definition of each movement category.
- The treatment of repeated letters.
- The inclusion or exclusion of Space and punctuation.
- The finger weights used.
- The complete results for each investigated arrangement.

Such an analyzer is future work. It is not part of the current repository.

Until those tests exist, midGard should be described as an actively developed custom layout with documented design objectives, not as a proven ergonomic solution.

---

## Conclusion

The January 2027 edition represents an important stage in the evolution of midGard Keyboard System.

The project began with a Colemak-inspired arrangement and gradually developed its own ergonomic priorities, alphabetic structure, layer architecture, and visual language.

The final RSAT arrangement was selected after investigating several alternatives.

Its defining characteristic is the deliberate redistribution of alphabetic workload away from the outer fingers and towards the inner fingers.

The design accepts that minimizing every individual conflict is not necessarily the same objective as creating a comfortable overall typing experience.

The current layout is:

```text
Q F W P       L U Y K
R S A T       ␣ E I O
Z X V C       N H D J
  Å Ä Ö       M G B
```

**midGard Keyboard System**

**Colemak RSAT EIO — January 2027**

> Not all fingers are equal. Your keyboard should reflect that.

> Protect the outer fingers. Empower the inner fingers.
