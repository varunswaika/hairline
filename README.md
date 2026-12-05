# hairline

> **Archived.** No longer maintained. This repository is kept as a record and is read-only.

Six isometric line drawings ("figures") that move with the pointer. Each is one HTML page. They use Lucas Marques's [Hairline](https://github.com/lucasmarkes/hairline) engine (`kernel.js`) and page (`bench.html`), copied into `.agents/skills/hairline-create/`. `skills-lock.json` records the source. Each figure is one `.js` file.

[Live demo](https://varunagarwalofficial.github.io/hairline/) · [MIT licence](LICENSE)

The figures:

| Figure | What it shows |
| --- | --- |
| `bloom` | Shrubs round a house grow where the pointer waters the garden. |
| `flip` | A clamshell phone whose lid swings open and shut as the pointer moves across. |
| `snap` | A flip phone that opens on hover; its buttons can be pressed by click or keyboard. |
| `storeys` | A two-storey house that opens into layers as the pointer moves up. |
| `swings` | A swing set with four kids; the swing under the pointer is pushed and its neighbours follow. |
| `two-swings` | Two kids on swings; hovering pushes one, and the other follows. |

## Running it

Open `index.html` in a browser to see all six figures on one page. Each `hairline-<name>.html` shows one figure on the engine's bench, with a slider. Nothing to install.

After you change a figure or the engine, run `node build-index.mjs` to refill the scripts in `index.html`. `--check` reports whether it is out of date.

To rebuild or check a figure, run the skill's scripts from this folder:

```sh
node .agents/skills/hairline-create/build.mjs <name>.js        # writes hairline-<name>.html
node .agents/skills/hairline-create/validate.mjs hairline-<name>.html
node .agents/skills/hairline-create/look.mjs <name>.js --answer x,y,z --edge x,y,z
```

`look.mjs` needs a browser. It installs `playwright-core` once, outside this folder, and writes the `-look.png`, `-blind.png` and `-motion.png` sheets.

## State

Finished and archived. `bloom` has no check images and `swings` has no `-rest.png`.

## Layout

| Path | What it holds |
| --- | --- |
| `<name>.js` | The source of each figure. |
| `hairline-<name>.html` | The built page for each figure (engine and figure inlined). |
| `hairline-<name>-*.png` | Check images from `look.mjs`: look sheet, blind pair, motion strip, rest view. |
| `.agents/skills/hairline-create/` | The skill: `SKILL.md`, rules, engine, bench page, build, validate and look scripts, two example figures. |
| `.claude/skills/hairline-create` | A link to the same skill folder. |
| `skills-lock.json` | Where the skill came from and its hash. |
| `index.html` | The demo page: all six figures. |
| `build-index.mjs` | Fills `index.html`'s kernel and figure scripts from the sources. |

## Licence

The figures are MIT, see [LICENSE](LICENSE). The Hairline engine and tools in `.agents/skills/hairline-create/`, also inlined into `index.html` and each `hairline-*.html` page, are by Lucas Marques under the MIT licence; the notice is in that folder's `LICENSE` and at the end of the top-level one.
