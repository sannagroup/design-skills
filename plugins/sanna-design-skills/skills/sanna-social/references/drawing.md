# Drawing an object

When a post is about something real that the library lacks (a key, a moving box, a bowl of porridge), draw it. `scripts/sanna-dots.js` builds it from simple 3D shapes, shades it in hard dots lit from the top left, as sanna.no's art is lit, and writes a small PNG cut to its ink.

```js
const D = require(process.env.SKILL + "/scripts/sanna-dots.js");   // SKILL=/abs/path/to/sanna-social node kaffe.js
const d = D({ width: 240, height: 220 });                          // the canvas in dots; the object must fit inside it
d.box({ x: -50, y: -40, z: 0, w: 100, d: 80, h: 6, r: 3, tone: .6 });   // a rounded block; x, y, z is its near bottom corner
d.tube({ x: 0, y: 0, z: 6, r: 20, h: 34, tone: .2 });                   // a cup; x, y, z is the centre of its base
d.tube({ x: 0, y: 0, z: 30, r: 15, h: 14, cut: true });                 // hollowed out: let a cutter overshoot what it cuts
d.bar({ from: [20, 0, 28], to: [30, 0, 16], r: 3, tone: .2 });          // a rod, its handle
d.ball({ x: -28, y: 22, z: 12, r: 6, accent: true, tone: .7 });         // a ball (rx, ry, rz for an egg); the one orange part
d.save("kaffe.png");
```

Then `<div class="art" data-art="kaffe.png" style="left:…; top:…; width:…; height:…" aria-label="En kaffekopp"></div>`, with the PNG next to the fragment. `save` prints the box to use.

- x runs down-right on the picture, y down-left, z up. Lengths are in dots; z = 0 is the floor. The canvas centres on x = 0, y = 0.
- `tone` separates the parts: `.1` paper, `.5` a mid surface, `.85` dark wood. Dark next to pale reads best. `accent: true` on one part at most: it is the post's orange.
- One object, one idea, simple enough to read at phone size. No text in it. If you have to explain it, draw something else.
- Options on `D({…})`: `floor: false` for no shadow, `outline: false` for soft round forms, `zoom`, and `cx`, `cy` to move what is centred.
- If the object is cut off, make `width` or `height` larger. Look at it on a post, change it, look again: it takes a second to run.
