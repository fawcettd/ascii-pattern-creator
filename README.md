# ASCII pattern creator

Animated icon-field backgrounds, drawn on one canvas. Your own icons take the place of ASCII characters.
There are no dependencies. The library is plain JavaScript.

- **`icon-field.js`** is the library. Add it to your project.
- **`index.html`** is the pattern creator. Open it in a browser, tune a pattern, then press **Export HTML**.
- **`examples/demo.html`** shows the smallest use of the library.

## Use the library

```html
<section id="hero">
  <h1>Your content</h1>
</section>

<script type="module">
  import { iconField } from './icon-field.js';

  const bg = iconField(document.querySelector('#hero'), { pattern: 'waves' });

  // When you remove the element:
  // bg.destroy();
</script>
```

The library sets `position: relative` on the host if the host is `static`. Set `overflow: hidden` on the host if its content can grow past the canvas.
Keep your text and controls in normal HTML above the canvas. The canvas has `aria-hidden="true"`.

### Methods

| Method | What it does |
| --- | --- |
| `bg.pulse({ element })` | Sends a ripple from the center of an element, or from `{ x, y }` in px inside the host. |
| `bg.destroy()` | Removes the canvas and all listeners. |

## Patterns

| Group | Patterns |
| --- | --- |
| Surface | `flat` (liquid), `ripple`, `waves` |
| Water network | `network`, `flow`, `overflow`, `sensors`, `sensornet`, `rain` |
| Fields | `contours`, `dna` |
| Gradient | `ridge` (contour lines), `subpixel` (CRT grid), `mosaic` (Voronoi), `pixelsort`, `folds` (satin), `bands` (stepped) |

## Options

Every option is optional. A `null` value means "use the default". The full list, with comments, is in `DEFAULTS` at the top of `icon-field.js`.

| Group | Options |
| --- | --- |
| Pattern | `pattern`, `seed`, `cell` (icon size in px), `speed` |
| Mode and color | `scheme` (`auto`, `light`, `dark`, `light-reverse`, `dark-reverse`), `color`, `background`, `palette` (`mono`, `aqua`, `icons`) |
| Icons | `shape` (`icons`, `circles`, `squares`, `diamonds`, `triangles`, `crosses`, `rings`) |
| Opacity | `baseOpacity`, `pipeOpacity`, `opacity`, `iconOpacity` |
| Pointer | `hover`, `hoverRadius`, `hoverStrength`, `click` |
| Gradient | `ramp` (a name or a list of hex colors), `gradientType` (`linear`, `radial`, `mesh`), `gradientAngle`, `gradientShift`, `gradientSpread`, `gradientReverse`, `meshPoints` |
| Background picture | `image` (URL or data URL), `video` (URL), `imageBlend` (any CSS blend mode), `imageOpacity`, `imageFit`, `imageLayer` (`behind` or `front`) |

The Aqua icons are the low, medium and high risk icons. Plain shapes can replace them with `shape`.

### Gradient ramps

The ramps use the AquaDNA `ui` color tokens, from dark to light: `aqua`, `ember`, `sand`, `sunset`, `forest`, `dusk`, `polar`, `ink`, `amber`, `violet`.
Pass your own list, for example `ramp: ['#001E55', '#2D52D2', '#8BDBFE']`.

### Background picture or video

`image` and `video` draw on the canvas, under the icons. Use `imageBlend` for the CSS blend mode and `imageOpacity` for the opacity.
If the icons hide the picture, lower `iconOpacity`, or set `imageLayer: 'front'`.
A video plays muted and loops. It pauses when the field is off screen or hidden.
The pattern `bands` paints solid cells, so the picture always goes in front for that pattern.

## Pattern creator

Open `index.html` in a browser (or serve the folder, for example with GitHub Pages).

1. Choose a pattern and tune the settings in the sections of the panel.
2. Press **Export HTML**. You get one `.html` file with only the code for your pattern and your settings.
3. A picture file is embedded in the export. A video file up to 4 MB is embedded too. For a bigger video, host it and set `video` to its URL.

**Copy options** copies the current options as a JavaScript object. An embedded picture shows as a placeholder in that text.

## Build

`index.html` is built from `src/template.html`, `icon-field.js` and `src/prune.js`:

```sh
python3 build.py
```

`src/prune.js` removes the code of the other patterns when you export.

## Behavior

- One animation loop. It pauses when the field is off screen or the tab is hidden.
- With `prefers-reduced-motion`, the field shows one still frame. Ripples and the pointer effect are off.
- Elements with `data-icon-field-ignore`, and interactive elements, do not start click ripples.
- If the canvas is not available, the host gets the plain background color.
