# Generators: sources drawn from data

A style changes a picture; it does not make one. Until C-058 every source was a scene drawn by hand for one picture,
which is fine for a cover and impossible for a site with fifty pages. A **generator** draws the source from data: give
it parts, a list of `{ label, weight }`, and it lays them out by a geometric construction. Any style can then render
the result, and a batch renders a whole set in one run.

The parts are whatever a picture should be built from: a document's sections weighted by their length, a budget's
lines by their cost, a survey's answers by their counts. The first use was 57 notes on responsible AI, each drawn from
its own sections (`runs/c058/`).

## The eight generators

All are in `engine/core/generators.js`. Each takes the parts, a seed, a palette and a size, and returns an SVG with
large shapes and strong value contrast, the two things C-030 found crafts keep. The same input gives the same bytes.

| Generator | What it draws | The construction |
| --- | --- | --- |
| `treemap` | one tile per part, area by weight, a mark in each | squarified treemap: parts laid along the shorter side while the row's worst aspect ratio improves (Bruls, Huizing & van Wijk 2000) |
| `rosette` | one petal per part round a hub | petal length runs with the square root of the weight, so area, not length, follows the data |
| `phyllotaxis` | a disc head, runs of discs coloured by part | floret *k* at radius *c*·√*k*, angle *k*·137.508°, the golden angle (Vogel 1979) |
| `voronoi` | cells grouped into one region per part | Voronoi cells by clipping the frame against each perpendicular bisector (Sutherland & Hodgman 1974), relaxed by moving each site to its cell's centroid (Lloyd 1982), then shared out by angle round the centre |
| `circlepack` | one circle per part, area by weight | largest first; each circle to the first free spot on an outward spiral; the cluster fitted to the frame |
| `superformula` | nested rings, the part count as symmetry | *r*(φ) = (\|cos(*m*φ/4)/*a*\|^*n*₂ + \|sin(*m*φ/4)/*b*\|^*n*₃)^(−1/*n*₁), *m* the number of parts (Gielis 2003) |
| `star` | nested *n*-fold stars, one layer per part | a {*n*/*k*} star's inner radius is cos(π*k*/*n*)/cos(π(*k*−1)/*n*) of its outer; layers alternate by π/*n*, as in girih |
| `truchet` | quarter-circle arcs joined into paths, the grid shared among the parts | each square's two arcs join edge midpoints, turned one of two ways at random (Truchet 1704; Smith 1987) |

`engine/check/generators.mjs` checks the constructions against their maths: treemap areas equal their shares
(error 10⁻¹⁷), packed circles never overlap, Voronoi cells tile the frame exactly, the superformula with *m* = 4 and
*n*₁ = *n*₂ = *n*₃ = 2 is the unit circle, the {5/2} star's inner radius is 1/φ², and bad input is refused with a message.

### Options

`width`, `height` (16 to 4096), `margin`, `frame` (`none` or `border`), `palette` (one of `indigo`, `madder`,
`forest`, `plum`, `teal`, `slate`, `wine`, `harbour`, `ochre`, `moss`, `umber`, or five colours: dark, mid, light,
accent, ground), `seed` (a number or a string; by default the parts' labels), and each generator's own: `gap`
(treemap, voronoi, circlepack), `count` (phyllotaxis discs, Voronoi sites, Truchet cells), `relax` (Lloyd passes).

A palette's three values of one hue are given out in the order dark, mid, light, mid, dark, light, so neighbouring
parts always differ in value: a craft that keeps only tones still tells them apart.

## Three ways to use them

**From an agent**, the MCP server's `generate` tool: `parts` for one picture, or `batch` for many (each item its own
name and parts), through any `style`, saved to `out_dir` with a contact sheet.

**From a script**, `service/batch.mjs` reads a manifest and renders every item:

```json
{ "defaults": { "generator": "treemap", "style": "parchin-kari", "preset": "card", "palette": "teal" },
  "items": [ { "name": "fairness", "parts": [ { "label": "Neutrality vs fairness", "weight": 412 } ] },
             { "name": "privacy", "parts": [ ... ], "palette": "wine", "seed": 7 } ] }
```

```
node service/batch.mjs manifest.json --out out/ --sheet out/sheet.png --report out/report.json [--svg]
```

Any default can be overridden per item. The report gives each picture's time and its likeness to its source.

**Just the source**, with no browser: `node engine/generate.mjs <generator> --weights 5,3,2 --out file.svg`, or
`--parts parts.json`; `node engine/generate.mjs list` lists generators and palettes.

## How well they work

C-058 measured every generator on the 57 notes through `parchin-kari`: whether each picture still follows its source
(likeness), and whether any two notes come out closer to each other than one note does to itself cut a second time
(the style's own seed). All eight pass both. Their margins differ: the generators that fill the frame keep notes far
apart (closest pair against one note cut twice: Voronoi 12.6 times, treemap 10.2, Truchet 8.7, circle packing 5.5),
and the ones that draw one centred figure only just clear it (superformula 2.6, star 1.8, rosette 1.3, phyllotaxis 1.2).
**For a set where every picture should look like its own, use `voronoi`, `treemap` or `truchet`.** The numbers are in
`runs/c058/measure.json` and the card; `runs/c058/gallery.webp` shows all eight through three crafts, and
`runs/c058/notes-treemap-parchin-kari.webp` the 57 notes.

## Sources

- Bruls, M., Huizing, K., & van Wijk, J. J. (2000). Squarified treemaps. *Data Visualization 2000*, 33–42.
- Vogel, H. (1979). A better way to construct the sunflower head. *Mathematical Biosciences*, 44(3–4), 179–189.
- Sutherland, I. E., & Hodgman, G. W. (1974). Reentrant polygon clipping. *Communications of the ACM*, 17(1), 32–42.
- Lloyd, S. P. (1982). Least squares quantization in PCM. *IEEE Transactions on Information Theory*, 28(2), 129–137.
- Gielis, J. (2003). A generic geometric transformation that unifies a wide range of natural and abstract shapes.
  *American Journal of Botany*, 90(3), 333–338.
- Lu, P. J., & Steinhardt, P. J. (2007). Decagonal and quasi-crystalline tilings in medieval Islamic architecture.
  *Science*, 315(5815), 1106–1110.
- Smith, C. S. (1987). The tiling patterns of Sebastien Truchet and the topology of structural hierarchy. *Leonardo*,
  20(4), 373–385.
