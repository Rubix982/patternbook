---
id: oil-painting
name: Oil painting
family: painting
materials: [linen or cotton canvas, size, priming, oil paint, solvent, hog-bristle brushes]
makes: []
models:
  - {by: lumenary, id: oil-impasto, relation: same}
  - {by: lumenary, id: impressionist, relation: analogous}
  - {by: patternbook, treatment: alla-prima}
primitives: [edge-tangent-field, hue-shift, importance-sampling, relief-shading, seeded-random, smooth-noise, specular-highlight, streamline-trace]
sources: [vam-constable, bas-sargent, ng-glossary, udel-kress, udel-r-and-m, wn-rules, wn-brushes, tate-oil, tate-canvas, tate-papers-39, getty-canvas, khm-rembrandt, blick-shapes, hertzmann-1998, kuwahara-1976, ottosson-oklab]
status: modelled
---

# Oil painting

Sections 1 to 7 and 9 written in C-046 to C-057 (2026-12-12), for direct painting (alla prima) only. Layered painting, with an
underpainting left to dry and glazes over it, is not written yet. Every claim about the process cites a source in
section 9; where a step is reasoned here rather than read in a source, it says "derived here".

## 1. The process

Direct painting is called *alla prima* (Italian for "at first attempt") or *au premier coup*: wet paint is laid on top
of wet paint, and the picture is meant to be finished in one sitting [vam-constable], "painted in one process, not as
several stages with the paint drying in between" [bas-sargent]. The look of one sitting often took many: Sargent's
*Carnation, Lily, Lily, Rose* was worked over two summers to keep that look [bas-sargent].

1. **The canvas.** Linen or cotton [tate-canvas], usually plain-woven [getty-canvas], sized and then primed before it
   is painted on [getty-canvas; ng-glossary "Canvas"].
2. **A toned ground.** An imprimatura is "a thin, translucent layer of colour applied to the ground before painting on
   it" [ng-glossary "Imprimatura"]; it can take the harsh white off the priming [udel-kress]. Painters had their own
   coloured grounds: "Poussin used reddish grounds, Rembrandt favoured brownish ones" [ng-glossary "Ground"]. Raw
   sienna is sold as an "underpainting base tone" for its transparency [wn-rules]. (No source opened names umber or
   sienna for an imprimatura specifically; the style's ground colours are a choice, not a finding.)
3. **The drawing and the lay-in.** The composition is outlined on the primed support [ng-glossary "Underdrawing"], in
   diluted paint or ink among other media [udel-kress]. Whistler laid in *Miss May Alexander* "with wide, blunt-ended
   brushes in dark grey" [tate-papers-39]; Sargent "employs thinned paints to begin with" [bas-sargent].
4. **Painting wet into wet.** A colour is laid beside or over another before the first is dry, "some intermingling of
   colour occurs" [ng-glossary "Wet in wet"]. A heavy stroke lifts the colour underneath into itself; only "a light
   touch will deposit paint on top without lifting the underneath color" [udel-r-and-m].
5. **Thin to thick.** "Each new layer of paint should contain slightly more medium than the one underneath", which keeps
   the paint underneath from cracking [wn-rules]; a heavily diluted layer dries in a few days, thicker oily layers take
   longer [tate-oil]. Impasto goes on the highlights [ng-glossary "Impasto"]; painters "focus the impasto on areas of
   greatest illumination and other focal points" and avoid it in the shadows [udel-r-and-m].
6. **The brushes.** Hog bristle, in flats, brights, rounds and filberts [wn-brushes]; the stiff bristles "leave visible
   brush marks" [wn-brushes]. A flat is "square-ended" [blick-shapes]; a short flat makes "sharp edges", a filbert "a
   broad mark with a soft edge" [wn-brushes].
7. **Where it stops.** In Constable's oil sketches "the grounds often remain visible across the composition" through
   thin paint [vam-constable]. In Whistler's *Miss May Alexander* the first brushstrokes show in the least finished
   area, where the skirt "fades to a light sketch of broad, horizontal marks" [tate-papers-39]. (The same paper says
   some of that painting's bare canvas is flaking and later lining, not Whistler's choice.)

## 2. Its constraints

- **One mixture per brushload.** The brush carries the colour mixed on the palette, so each stroke is one colour, and
  a form turns in steps from one stroke to the next instead of in a smooth gradient. (Derived here from the process.)
- **The brush sets the smallest mark.** Nothing finer than the smallest brush in use can be painted, and a painter
  finishing in one sitting uses the small brushes only where the picture is carried furthest. (Derived here.)
- **Wet paint moves.** A new stroke mixes with or lifts the wet paint under it [ng-glossary "Wet in wet";
  udel-r-and-m], so a clean colour over another needs a light touch or thick paint.
- **Thin first, thick last.** Fat over lean [wn-rules] puts the thin, lean paint at the bottom and the thick paint on
  top, and the thick paint goes where the light is [udel-r-and-m].
- **Thin paint is not opaque.** "In thinner areas of paint, the ground shows through, cooling and darkening the tone";
  thick highlights hide it [tate-papers-39].
- **Paint can't reach a screen's black or white.** Its range of values is narrower than a photograph's. (Derived here;
  the amounts in section 4 are first guesses, not measured from paint.)
- **The painting stops somewhere.** What is not painted shows the ground and the drawing [vam-constable;
  tate-papers-39].

## 3. Its imperfections

- **Dry brush.** As the brush runs out, "the dry paint attaches only to the upper ridges", leaving the colour beneath
  visible in the valleys [udel-r-and-m]; dryish paint can "skip across the texture of the canvas weave"
  [tate-papers-39], and a partly dry brush makes broken lines [udel-kress].
- **Bristle marks.** Hog bristles leave visible marks [wn-brushes], and a brush's hairs don't all carry the same paint.
- **Lifted colour.** A stroke drags some of the wet paint it crosses [udel-r-and-m].
- **The weave shows through thin paint** [tate-papers-39; khm-rembrandt "the paint is applied so thinly that the
  canvas underneath shows through"].
- **Each brushload is mixed a little differently.** (Derived here.)
- **Ragged edges.** A stroke's sides and ends are not straight, and where the painting stops its edge is not a line.
  (Derived here.)

## 4. The maths

The model is `engine/core/oil.js` (the canvas, the ground, one stroke, the light) and `engine/styles/alla-prima.js` (the
plan: what is mixed, where each brush goes, which way each stroke runs). Every random choice is seeded. Numbers are
first guesses tuned by eye on C-029's five test pictures, not measured from paintings.

**The canvas.** The weave's height $T\in[0,1]$: each thread round in section, the one on top at a crossing rising
toward its middle, threads unevenly thick, positions warped by smooth noise $n$; mixed 55:45 with the priming's own
grain, $T = 0.55\,v_{\text{weave}} + 0.45\,(0.5+0.5\,n(x/2.3, y/2.3))$. (Derived here.)

**The toned ground and the drawing** are stains, which filter what is under them (a thin transparent layer):

$$C \leftarrow C\cdot g^{\,d},\qquad d_{\text{ground}} = r(x)\,(1.1-0.3\,T)$$

$g$ is the stain's colour, $r$ the rag's uneven passes (smooth noise around 0.78), and the $T$ term puts more wash
between the threads than on their tops. The drawing uses $d = 0.9\,S(0.012, 0.04, G_{2.6}-G_{1.4})$, a difference of
two blurs of the brightness, so it follows the picture's edges; the darks are rubbed in where the blurred brightness
is below 0.5. $S(a,b,x)$ is the smoothstep from $a$ to $b$. (Derived here.)

**One stroke.** At distance $t$ along a stroke of length $L$, and $u$ across it:

$$q(t)=q_0\,e^{-t/(\rho L)},\qquad \alpha = S\big(\nu-0.22,\ \nu+0.22,\ q(t)\,b(u)\big)\cdot e(t,u)\cdot o,\qquad \nu = 0.72-0.55\,T$$

$q$ is the paint left on the brush, $b(u)=1+0.25\,n(u/c)$ the share carried by the bristle clump at $u$, $\nu$ how much
paint a point of the canvas needs before it takes any (less on the thread tops), $e$ the ragged sides and ends, $o$ the
paint's opacity. When $q$ falls below about 0.7 only the thread tops take paint: the dry-brush tail. The brush's colour
$B$ takes up the wet paint $C$ it crosses, step by step:

$$B_{j+1}=B_j+\kappa\,\min\!\big(1,\ \tfrac{h_j}{0.5}\big)\,\min\!\big(1,\ \tfrac{\Delta}{w}\big)\,(C_j-B_j)$$

with $h_j$ the paint's thickness there, $\Delta$ the step and $w$ the brush's width. Some bristles carry a second,
unmixed colour. The paint left adds thickness $h \mathrel{+}= \alpha\,\beta\,\big(0.7\min(q,1.3)\,b + 0.22\,S(0.6, 0.95, |u|/\tfrac{w}{2})\big)$,
the second term the lips where paint is pushed out at the sides. (The pickup follows [udel-r-and-m]; the forms are
derived here.)

**What is mixed.** The picture's colour in OKLab [ottosson-oklab], lightness $L$ and opponent axes $a$ (green to red)
and $b$ (blue to yellow), becomes the colour mixed:

$$L' = L + 0.16(1-L)^6 - 0.07L^6,\qquad \delta = 0.5\,(L'-0.55) + 1.4\,(L-\bar L)$$
$$a' = \chi\,a + 0.07\,\tau\,\delta,\qquad b' = \chi\,b + 0.16\,\tau\,\delta + 0.012\,\tau$$

$\bar L$ is the brightness around the point (blurred over 4 % of the picture), so the side of a form away from the light
turns cooler and the side toward it warmer; $\tau$ is the temperature dial and $\chi$ the colour push. The value
compression only moves the darkest and lightest values. (Derived here; warm lights against cool shadows is a painters'
convention, not a constraint of oil paint, and no source in section 9 states it.)

**Where each brush goes.** Five brushes, the biggest $w_0$ and then $0.55$, $0.32$, $0.2$ and $0.11$ of it. A finish
field $F = 1-(r/R)^2 + 0.22\,n_1 + 0.06\,n_2$ falls off from the centre of interest (the middle of the picture's detail,
drawn halfway toward the frame's centre); brush $i$ goes only where $F$ is above 0.02, 0.3, 0.55, 0.74 and 0.8. The two
smallest look at the picture blurred to 0.3 of their width (the others 0.45), and lay paint with a light touch, pickup
$\kappa$ of 0.12 and 0.04 against 0.15 to 0.29 for the others, so they put paint on top instead of lifting what is under
it [udel-r-and-m]. Added in C-047, after C-046's judge found the details smudged: fine detail in the middle of the frame
(`runs/c046/detail.py`) went from r = 0.164 to 0.502. On a grid of cells
the size of the brush, a stroke is placed at the worst point of a cell when the painting differs from what is seen there
by more than a tolerance, as in Hertzmann's layered painting [hertzmann-1998] and Lumenary's `impressionist` model below.

**Colour at the edge.** After the biggest brush, loose strokes are laid in a band around where the painting stops
($F$ from $-0.16$ to $0.34$), $0.9\,\epsilon\,A_{\text{band}}/w_0^2$ of them for the edges dial $\epsilon$: 0.55 to 1.15 of
the biggest brush wide, 1.6 to 3.6 times as long, near the hand's diagonal, drier than the painting's strokes, each in
one of the painting's nine main mixtures (k-means on the mixed colours) or the colour under it, with chroma pushed by
1.35. Asked for by C-046's judge (more colours along the edges); derived here, not from a source on the process.

**What is painted from: value families and cut shapes (C-050, C-051).** Before any brush, the mixed picture is
simplified twice with a Kuwahara filter of radius $4k\cdot$`sharp`/100 (each point takes the mean colour of whichever
of the four squares meeting at it varies least in brightness, so the inside of a shape goes flat and its edges stay
hard) [kuwahara-1976]. Its values are then grouped into `families` families by one-dimensional k-means on OKLab
lightness, and each colour is pulled toward its family's value, $L' = c_g + 0.3\,(L - c_g)$, with the darkest family
darkened further to $0.78\,L'$, so the darks are painted as shapes. Every stroke is clipped to its family: it leaves
paint only where the family is its own (`mask` in `stroke`), the way a painter cuts one shape against the next. With
`sharp`, the paint inside the painting is also more opaque, carries more load and takes up less of what is under it
($o \to o + (1-o)\,s$, $q_0 \to q_0 + 0.2\,s$, $\kappa \to \kappa\,(1-0.75\,s)$ for $s$ = `sharp`/100). All derived
here, from a reference portrait Saif sent (C-048), read by eye: hard edges between planes, flat opaque colour, and a
face in a few value families with its darks as shapes. Seven fixed value steps with hard edges (C-050) left the face
vague; four families from the picture's own values (C-051) were picked as clearer on 4 of 4.

**Bolder strokes, crisp features, stronger contrast (C-053, on by default).** `bold` widens the middle brushes (to
0.65, 0.46 and 0.3 of the biggest at 100), raises the bar before a smaller brush goes in (the tolerance times
$1 + 3\,b$) and carries strokes further (their reach and colour tolerance times $1 + b$ and $1 + 0.4\,b$). `features`
adds a last brush of 0.07 of the biggest that paints from the unsimplified picture, uncut by the value families, only
where the picture's fine detail (brightness against its 1.5 px blur, averaged over 3 px) is in its top 2.5 to 14.5 %
within the finished part: an eye, a nostril, a mouth. `contrast` spreads the mixed values from 0.55 by
$1 + 0.5\,c$, darkens the darkest family to $0.78 - 0.18\,c$ of its value and lightens the lightest by $8\,c$ %. All
three answer the gaps Saif named in C-051's face ("Bolder brushstrokes, Crisper features, Stronger contrast") and were
picked together over C-051 on the head and two of three test pictures; derived here.

**Several centres, and shapes kept (C-056, on by default).** `centres` adds up to two more centres of interest, the
strongest peaks of fine detail (brightness against its 3 px blur, averaged over 6 % of the picture) at least 22 % of
the picture apart and at least half as strong, each carried over 0.6 of the first one's reach. `shapes` keeps a place's
value where it stands out from what is around it ($L' = c_g + \kappa_s (L - c_g)$ with
$\kappa_s = 0.3 + 0.7\,s\,S(0.06, 0.16, |L - \bar L_{6}|)$ instead of 0.3), stops a stroke where the value jumps by more
than 0.1 as well as at its family's edge, and mixes each stroke from the pixels of its own shape within 0.45 of its
width. Asked for by Saif's line that the portrait cut off "the airplane model in hand"; the rocket came back only with
all three, and was picked on the portrait. Derived here.

**Passes kept as dials, off by default.** *Ground and lay-in* (C-057): `ground` "picture" moves the ground from sienna
toward the colour of the picture's darks as the picture gets darker, and `layin` lays the simplified picture's local
colour on thinly before the first brush; they took the brown off the dark pictures and lost on all four. *Light and
planes* (C-052): `light` pushes each value away from the value
around it before the families are grouped, and `planes` makes each connected area of a family close to its mean colour;
together they lost 4 of 4 to C-051. *Highlights* (`highlights`, C-054): wide, dry, near-white strokes along the form on
the brightest ridges of the finished part, after the impasto on the lights in the sources [ng-glossary "Impasto";
udel-r-and-m]; lost on the head to C-053 ("too light splotches near the eyes"). Rebuilt in C-055 one value step above
the colour under it ($L + 0.07$ to $0.10$) and kept off the features and 5 px round them; lost on the head again, so
off by default. *Colour in the painting* (`broken`, C-048): after the third brush, strokes of
a pushed colour (one of nine main mixtures, or the colour seen turned 57 to 137 degrees in hue, chroma 0.04 to 0.13) at
the value seen under them, laid along the form and carried only while the value seen stays within 0.06 of theirs. At 50
it nearly doubled the local colour variety in the middle of the frame (0.0065 to 0.0117, `runs/c048/chroma.py`) and
lost a blind pick together with C-048's lines. *Details in dark strokes* (`lines`, C-049): dark accents at the end,
traced along creases (where the brightness, blurred at 1.6 px, bends up on both sides, judged against the contrast
within 6 px and only where lighter on both sides) and along the shadow side of the strongest edges, cut into strokes of
22 to 50 px each pressed at one end and lifted at the other (`line` with the 'press' profile and dry bristles), with
short dabs for spots such as eyes. It raised fine detail from 0.502 to 0.612, but the judge read the accents as "dark
pencil lines" (C-050). Both derived here, not from a source.

**Which way and how long.** The direction follows the form where the brightness has one (the structure tensor, blurred
at the brush's size) and the hand's own diagonal where it has none, blended on doubled angles by the tensor's
coherence. A stroke is carried both ways from its point while what is seen stays near its mixture. (Derived here.)

**The light.** The surface is $h + 0.12\,T\,e^{-h/0.25}$ (thick paint fills the weave), lit from the upper left:
shade $= 1+0.55\,(\mathbf n\cdot\mathbf l/l_z - 1)$, plus a small specular term on thick paint (primitives:
relief-shading, specular-highlight).

## 5. Dials

`brush` (the biggest brush), `finish` (how far from the centre of interest the painting is carried), `detail` (how
readily the small brushes go in), `temperature` (warm lights, cool shadows), `colour` (how far the colour is pushed),
`sharp` (hard edges: how far the picture is simplified into flat shapes, and how opaque the paint is), `families`
(value families, 4; 0 for none), `centres` (3), `shapes` (70), `bold` (60), `features` (crisp features, 60), `contrast` (50), `highlights`,
`light` and `planes` (0), `edges` (how much loose colour where the painting stops), `layin` (0), `broken` (colour in the
painting, default 0), `lines` (details in dark strokes, default 0), `ground` (burnt sienna, the default; toned for the picture;
raw umber, red oxide, grey, or white and untoned), `relief` (thickness of paint, 20), `seed`.

## 6. Variants

- **The oil sketch outdoors.** Constable's sketches leave the ground showing across the picture [vam-constable].
- **Au premier coup portraits.** Sargent's thinned paint first, then thicker [bas-sargent]; Whistler's thin passages
  where the ground and weave show, with thick highlights [tate-papers-39].
- **The ground's colour.** Reddish (Poussin) or brownish (Rembrandt) [ng-glossary "Ground"].
- **Thick relief.** Lumenary's `oil-impasto` (section 8) models paint so thick that light on its ridges carries the
  picture; this page's style keeps relief low.

## 7. What it makes

Not filed in the atlas yet. The atlas's painting table lists academic oil and easel painting in colonial art schools
(`atlas/painting-and-depiction.md`), which is layered more than direct.

## 8. Models

<!-- models:start (generated by tools/process_models.mjs; edit outside these markers) -->

### Oil Impasto (`lumenary:oil-impasto`, models this process)

_From: European oil painting; when: 17th century onward, famous in the 1880s; works best on: Landscapes and portraits with strong light._

Thick oil paint stands up from the canvas, and most of what we read as paint is light and shadow on that relief. So this treatment builds two pictures from the same brush strokes: a colour map and a height map. Each stroke is a small ridged landscape with bristle furrows and piled-up lips, and one light does the rest.

**How it is made, as the model does it:**

1. Scatter short fat strokes over a jittered grid, with a second pass at half the size for details.
2. Give each stroke the colour of the blurred picture at its centre, varied by 6 percent, and an angle that mixes the picture’s edge direction with a loose random direction.
3. In the height map, make each stroke a base height with three thin bristle furrows and bright lips on both sides where paint piles up.
4. Blur the map slightly and take its slopes by finite differences, scaled by the thickness slider.
5. Light the result with a diffuse term for broad shading and a highlight for the wet shine.

**The maths:**

$$\theta=\arg\Big(w\,e^{\,i(\varphi+\pi/2)}+(1-w)\,e^{\,i\theta_0}\Big),\qquad w=f\cdot\operatorname{clip}\big(12\,\lVert\nabla L\rVert\big)$$

_Stroke angle: φ is the gradient direction, θ₀ the loose random direction, f the follow-the-shapes slider._ (primitives: edge-tangent-field, seeded-random)

$$\mathbf n=\frac{(s_x,\;s_y,\;1)}{\sqrt{s_x^2+s_y^2+1}}$$

_s_x and s_y are the slopes of the height map, magnified by 1 to 9 with the thickness slider._ (primitives: relief-shading)

$$C=C_{\text{paint}}\Big(0.5+0.62\,\frac{\max(0,\mathbf n\cdot\mathbf l)}{l_z}\Big)+140\,\sigma\,\max\!\big(0,\ \mathbf n\cdot\hat{\mathbf h}\big)^{26}$$

_Diffuse shading plus a specular glint. l is the unit light direction (l_z = 0.7 before normalising), h its half-vector with the viewer, σ the wet shine slider._ (primitives: relief-shading, specular-highlight)

**Dials:** `size` (Brush size) = 45 [0 to 100]; `flow` (Follow the shapes) = 70 [0 to 100]; `relief` (Thickness of paint) = 60 [5 to 100]; `shine` (Wet shine) = 45 [0 to 100]; `angle` (Light from) = 135 [0 to 360]; `seed` (Repaint) = 1.

**History:** Oil paint became the main medium of European painting in the fifteenth century, and Rembrandt used thick paint to make highlights rise from a flat ground. Impasto was pushed much further by Vincent van Gogh in the 1880s. The collapsible metal paint tube, patented by John Goffe Rand in 1841, let painters carry colours outdoors.

_Model `processes/models/oil-impasto.json`; as captured from his site, `processes/sources/theory-pages/07-painterly.md`; code `engine/styles/oil-impasto.js`. Lumenary by Mursal Furqan Kumbhar (https://github.com/mursalfk/lumenary), used with his permission; see NOTICE.md. Converted to patternbook's model format by tools/process_models.mjs; his text and maths are unchanged._

### Impressionist (`lumenary:impressionist`, a style that rests on this process)

_From: Paris; when: 1870s and 1880s; works best on: Landscapes, gardens and water._

Impressionist painters worked quickly outdoors, laying down short visible strokes of colour to catch the light before it changed. The program does the same in three passes: big brushes for the broad colour, then smaller ones only where the picture still differs from the canvas. Strokes run along lines of equal brightness, so they follow edges instead of cutting across them.

**How it is made, as the model does it:**

1. In the first pass paint over a very blurry copy of the picture enlarged to the canvas.
2. In the second and third passes compare the canvas with the picture blurred to half the brush radius.
3. On a grid of cells, sample five random points, and place a stroke at the worst one if the average colour error is above a threshold.
4. Make each stroke follow the isophote, the line of equal brightness, by turning the brightness gradient by 90 degrees and stepping along it until the colour drifts too far.
5. Tone each stroke in the impressionist spirit: more saturation, lighter lightness, and shadows pushed toward violet.

**The maths:**

$$\bar e=\frac{1}{15}\sum_{k=1}^{5}\big(\lvert\Delta R\rvert+\lvert\Delta G\rvert+\lvert\Delta B\rvert\big)_k>\tau,\qquad \tau=60\,(1-D)+8$$

_A stroke is placed in a cell only if the mean error exceeds τ; D is the detail slider (the first pass paints everywhere)._ (primitives: importance-sampling)

$$\mathbf d=\frac{\big(-\partial_y L,\ \ \partial_x L\big)}{\lVert\nabla L\rVert},\qquad \mathbf x_{j+1}=\mathbf x_j+0.9\,R\,\mathbf d_j$$

_Stroke path along the isophote of the blurred luminance L (the sign is kept the same as the previous step so the stroke does not fold back)._ (primitives: edge-tangent-field, streamline-trace)

$$h'=h+\min\!\big(0.5,\ 1.4\,g\,(0.4-l)\big)\,(0.72-h)\qquad (l<0.4)$$

_Shadow colour: dark hues slide toward violet (0.72 of the colour wheel); g is the sunlit colour slider._ (primitives: hue-shift)

**Dials:** `brush` (Brush size) = 45 [0 to 100]; `detail` (Detail) = 55 [0 to 100]; `length` (Stroke length) = 45 [1 to 100]; `glow` (Sunlit colour) = 55 [0 to 100]; `canvas` (Canvas texture) = true; `seed` (Repaint) = 1.

**History:** The movement is named after Claude Monet’s Impression, Sunrise, shown in 1874 at the first independent exhibition of the group in Paris. Cheap paint tubes let painters work outdoors, and the group’s short strokes of broken colour replaced the smooth finish of the academies. The layered stroke method used here was described by Aaron Hertzmann at SIGGRAPH in 1998.

_Model `processes/models/impressionist.json`; as captured from his site, `processes/sources/theory-pages/07-painterly.md`; code `engine/styles/impressionist.js`. Lumenary by Mursal Furqan Kumbhar (https://github.com/mursalfk/lumenary), used with his permission; see NOTICE.md. Converted to patternbook's model format by tools/process_models.mjs; his text and maths are unchanged._

<!-- models:end -->

### Alla Prima (`patternbook:alla-prima`, models this process)

The process of sections 1 to 3 as code: `engine/core/oil.js` and `engine/styles/alla-prima.js`, with the maths in
section 4. **What it models:** the toned ground, the drawing and rubbed-in darks, five flat brushes from big to small
placed where the painting is still wrong, the smallest with a light touch, each clipped to its value family on a
picture simplified into flat shapes, loose colour where the painting stops, a brush that runs dry on the weave, lifts
wet paint and carries unmixed streaks, thin paint first and thick in the lights, and an edge where the painting stops. **What it leaves out:** a
painter's choices of what matters (the centre of interest is guessed from where the picture has detail), scraping and
wiping out, the palette knife, glazes, and any measured colour of real paint. **How it was checked (C-046):** brightness
likeness 0.928 with its picture (median over C-029's five; 0.143 against a different picture), the same bytes in Node
and a browser, and a blind pick by Saif against `oil-impasto` and `impressionist` on three pictures: picked on all three
as the most like an oil painting a person made, with the details too smudged (the judge's note). **C-047:** with the
light-touch smallest brushes and colour at the edge, fine detail in the middle of the frame rose from r = 0.164 to
0.502, and the revised style was picked over C-046's on all three pictures. **C-048:** broken colour inside the planes
and the drawing restated on top lost to C-047's defaults on all three; they are dials, off by default. **C-049 to
C-051:** the judge asked for the reference's "sharpness". Dark accents (C-049) and hard-edged strokes over seven value
steps (C-050) were not picked; four value families with the darks as shapes (C-051) were picked as clearer on all four
pairs, including a head painted from NASA's full-resolution scan. **C-052, C-053:** flat planes with the light pushed
apart lost 4 of 4; bolder strokes, crisp features and stronger contrast, the three gaps Saif named, were picked on the
head and two of three test pictures.

## 9. Sources

All opened on 2026-12-12 and quoted word for word in sections 1 to 3, except where a line says otherwise.

- **vam-constable**: V&A Blog, "Constable sketches up close and personal" (2014),
  https://www.vam.ac.uk/blog/caring-for-our-collections/constable-sketches-up-close-and-personal. Alla prima; the ground
  left visible in the oil sketches.
- **bas-sargent**: Hellen and Kilmurray, "Carnation, Lily, Lily, Rose and the process of painting", British Art Studies
  issue 2, appendix glossary,
  https://britishartstudies.ac.uk/issues/02/_assets/downloads/publication-sargent-conservation.pdf. Au premier coup;
  wet-in-wet; thinned paint first; the one-sitting look took many sittings.
- **ng-glossary**: National Gallery, London, glossary: Imprimatura, Ground, Canvas, Underdrawing, Wet in wet, Impasto,
  https://www.nationalgallery.org.uk/paintings/glossary/ (each term's own page).
- **udel-kress**: University of Delaware Art Conservation (Kress), "What is an Underdrawing?",
  https://artcons.artsci.udel.edu/kress/historical-materials-techniques/entry/7153. The toned ground cuts the white;
  diluted paint for drawing; a partly dry brush makes broken lines.
- **udel-r-and-m**: University of Delaware Art 231, "Techniques", quoting Robertson and McDaniel, *Painting as a
  Language*, pp. 34-35, https://www1.udel.edu/artfoundations/beg_painting/techniques.html. Dry brush on the ridges;
  lifting the colour underneath; impasto in the lights, not the shadows.
- **wn-rules**: Winsor & Newton, "What are the three oil painting rules?",
  https://www.winsornewton.com/blogs/guides/three-oil-painting-rules (fat over lean); and "Sienna",
  https://uk.winsornewton.com/blogs/articles/sienna (raw sienna as an underpainting base tone).
- **wn-brushes**: Winsor & Newton, Artists' Oil Hog Brush pages (short flat/bright, filbert) and "Introduction to oil
  painting", https://www.winsornewton.com/blogs/guides/introduction-to-oil-painting.
- **tate-oil**: Tate, Art Term "Oil paint", https://www.tate.org.uk/art/art-terms/o/oil-paint. Drying of thin and thick layers.
- **tate-canvas**: Tate, Art Term "Canvas", https://www.tate.org.uk/art/art-terms/c/canvas.
- **tate-papers-39**: Scott, Griffin, Townsend and Lee, "Whistler's Finish in his Portraits of Cicely and May Alexander",
  Tate Papers 39, https://www.tate.org.uk/research/tate-papers/39/whistlers-finish-in-his-portraits-of-cicely-and-may-alexander.
  The lay-in; the ground through thin paint; paint skipping across the weave; the least finished area.
- **getty-canvas**: Getty Publications, *Conserving Canvas*, glossary, https://www.getty.edu/publications/conserving-canvas/glossary/.
- **khm-rembrandt**: Kunsthistorisches Museum Wien, Rembrandt site, "Pigments, brushes and palette",
  https://rembrandt.khm.at/en/pigments-brushes-and-palette/.
- **blick-shapes**: Blick Art Materials (a retailer), "Brush Shape Differences",
  https://www.dickblick.com/learning-resources/buying-guides/brush-shape-differences/.
- **hertzmann-1998**: Aaron Hertzmann, "Painterly Rendering with Curved Brush Strokes of Multiple Sizes", SIGGRAPH 98.
  Layered painting from big brush to small, each layer only where the canvas still differs. Cited from the paper's
  well-known method, not re-read for this card.
- **kuwahara-1976**: M. Kuwahara, K. Hachimura, S. Eiho and M. Kinoshita, "Processing of RI-angiocardiographic images",
  in *Digital Processing of Biomedical Images* (Plenum, 1976). The four-square filter. Cited from its well-known method,
  not re-read for this card.
- **ottosson-oklab**: Björn Ottosson, "A perceptual color space for image processing" (2020),
  https://bottosson.github.io/posts/oklab/. The colour space and its conversion matrices. Not re-read for this card.

**The style reference, not a source for the process.** Saif named the character portraits of *Disco Elysium* (ZA/UM,
2019), whose art director was Aleksander Rostov (GamesRadar+, "Disco Elysium comes to life once the talking stops";
MCV/DEVELOP, "The Art Of Disco Elysium"). Rostov says some characters' portraits "literally dissolve into sloppy
brushwork" (GamesRadar+). Whether the portraits were painted in oil or digitally could not be sourced. Nothing of the
game's is copied: the style is built from the process above.
