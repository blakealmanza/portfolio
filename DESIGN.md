---
name: Blake Almanza
description: A white portfolio where each project is a tile in its own soft color that opens into its case study.
---

# Design system

## The idea

The home page is one plain sentence, then a grid of the work. Each project has one color. Its tile grows into the first screen of its case study, the case study itself is white with large screenshots, and it ends on a full-width band in the next project's color, then a slim white footer with how to get in touch.

## Color

The portfolio is off-white (`--ground`) with near-black ink (`--ink`), gray supporting text (`--muted`), and a panel (`--panel`) behind small pieces of interface. These neutrals all lean very slightly warm, faint enough that the page still reads as white. Never use pure white or pure black for a surface or text. The two exceptions are the black bands in Mosaic and RaspiScore, which have to match the black in their pictures.

Project colors are one family: about the same lightness and strength, with only the hue changing. Text on them is near-black with a hint of the hue, at 10:1 contrast or better. A new project picks a new hue, never a louder or darker color.

| Project | Background | Ink |
|---|---|---|
| Better Halo | #FEC79E | #251A13 |
| PriceRight | #A1E6C3 | #13201A |
| Mosaic | #DBCAFF | #1E1B26 |
| Golf Caddie | #C4DFA3 | #1A1F14 |
| Sideline | #BAD7FE | #161D27 |
| Music App | #FEC2D3 | #26191C |
| WSBRI | #E8D4BB | #231B11 |
| RaspiScore | #E8D98F | #201D11 |
| Annie's | #C3D1AE | #1A1F13 |
| Kimbo | #A8DDD9 | #10201F |

## Type

Host Grotesk everywhere. A project's own typeface is used only for its name, never for anything else. One drawn much wider than the rest is set smaller with `face.scale`. Sizes are the `--text-*` tokens in `tokens.css`, used through `src/styles/type.module.css`.

## Layout

- Drawn at 1440 and 390 wide. The page is at most 1440 wide inside `--gutter`.
- Tiles are sized in a design unit (`--u`), so everything in them keeps its place at any width.
- The sentence fills the first screen, leaving only the first tiles' names showing.
- Case study openings center the copy on the picture, and the picture is always shown whole.
- Copy sits above or beside a picture. It goes below only when both fit on screen together.
- Avoid repeating a heading-left, text-right layout from section to section.

## Motion

- Opening a project: the tile's color grows into the opening, and its name and picture travel with it (`transitions.css`, `transitions.ts`). Check it in Safari as well as Chrome.
- Opening a project from a row in About fades the case study in, since no tile is there to grow.
- The header takes the color of the section under it.
- The headline does not animate. Everything respects reduced motion.

## Building blocks

- `components/primitives/`: `Card` (panel, white, outline or dashed), `Grid`, `Split`, `Stack`, `Container`, `StoryCopy`, `Statement`, `ItemLabel`, `Captioned`, `Reveal`.
- `components/sections/`: `Section`, `Beside`, `Band`, `Pair`, `Choices`, `Figures`, `Steps`, `Annotated`, `Tabs`.
- `components/media/`: `Screen` for a screenshot or a crop of one, `Phone`, `ShotFrame`, `LoopVideo`.
- `components/project/`: the three places a project appears in its color, which are its tile, its opening and the next-project band, plus `OriginList`, the rows in About that name a project on its color.

Each case study is composed from these in its own order. The problem statement comes first or second; the order after that is the project’s own, and differs from its neighbors. Each idea is told once. The README says where each kind of change goes.
