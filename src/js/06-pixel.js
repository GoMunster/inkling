/*
 * 06-pixel.js: Inky's pixel art, the writer's own sprites drawn in Aseprite, shown when LOOK.pixel is on
 *
 * Each sprite is a PNG (as a data URL) on a 64x64 canvas, drawn into the pet's 160x160 space at 2.5x with
 * image-rendering: pixelated. Forms that have no pixel art yet keep the classic drawing (pixFor). Animation stays
 * on the pixel grid: the egg rocks one art pixel at a time, and its cracks are drawn pixel by pixel.
 */
// The sprites so far, by form.
const PIXEL = {
  egg: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAB4UlEQVR42u2aPU7DMBiGk0+9Q8vAhsINunXiCGxMSNwAhgoJMSCkigFugNSpG1sXBqZuvQERGwNwijIFGROnqfP9GOV9trRW4vf9fmynzTIAAAAAAAAAAAAAAADoEbnVg4ejYuNef32WeS8MqISvy9Wvz8fFxMSI3Fq4j7YRlJJ4d4xfIv82A3zxL4/vf8Ycne2bZQJZiw99rpUJlELaW5pAWuJD0bfuCSQlfjZdsN1T0gRKXby0CQOpiUqwLlc/q0NyBkikp9s33KVyOCo2XMsjaUW/bq1v+t5vmtU1d4aRZvS3mWCRcTnXZHaNTCi9Q+P8MeNiwrJLzLkiIdn8JA9NLCUwmy6iNzqxzZFrqSXuiWmIT6YJah1ZJedAHOmvlQX+vU+P79PbCXJtdrQYWKVeXabEmtFlZ0ic6c/ZyNqMOTzY61wGZJnyKUB9Ft/ZgMu7E9PJv759ZPOnCxsDQk1HspOH7t1lO0xZzyGNCKX8jE4nqZiT4C6NsEnscvmc3Zzf2pZAzIPbRnCbeI76ZysB7heVTVTiq+ibvxDxS8FP8TZve9qMd6POkfqsBrgm1G2PuzSuOuFc4lkNaDIixgBXOHfURQ2oOyleP1xF3cevc4mfytX+H6C50gAAAADt+AYsDQfYpk4LiQAAAABJRU5ErkJggg=='
};
// The egg's cracks by stage (0 to 3, as the first words come in), in art pixels on the 64x64 canvas.
const PIX_CRACKS = [
  '',
  'M23 37h1v1h-1zM24 37h1v1h-1zM25 38h1v1h-1zM26 38h1v1h-1zM27 39h1v1h-1zM28 39h1v1h-1zM29 38h1v1h-1z',
  'M18 37h1v1h-1zM19 37h1v1h-1zM20 38h1v1h-1zM21 38h1v1h-1zM22 39h1v1h-1zM23 39h1v1h-1zM24 38h1v1h-1zM25 38h1v1h-1zM26 37h1v1h-1zM27 37h1v1h-1zM28 38h1v1h-1zM29 38h1v1h-1zM30 39h1v1h-1zM31 39h1v1h-1zM32 38h1v1h-1zM33 38h1v1h-1zM34 37h1v1h-1zM35 37h1v1h-1zM36 38h1v1h-1zM37 38h1v1h-1zM38 39h1v1h-1zM39 39h1v1h-1zM33 36h1v1h-1zM34 35h1v1h-1zM34 34h1v1h-1zM35 33h1v1h-1z',
  'M17 38h1v1h-1zM18 38h1v1h-1zM19 39h1v1h-1zM20 39h1v1h-1zM21 38h1v1h-1zM22 38h1v1h-1zM23 37h1v1h-1zM24 37h1v1h-1zM25 38h1v1h-1zM26 38h1v1h-1zM27 39h1v1h-1zM28 39h1v1h-1zM29 38h1v1h-1zM30 38h1v1h-1zM31 37h1v1h-1zM32 37h1v1h-1zM33 38h1v1h-1zM34 38h1v1h-1zM35 39h1v1h-1zM36 39h1v1h-1zM37 38h1v1h-1zM38 38h1v1h-1zM39 37h1v1h-1zM40 37h1v1h-1zM41 38h1v1h-1zM42 38h1v1h-1zM43 39h1v1h-1zM44 39h1v1h-1zM45 38h1v1h-1zM46 38h1v1h-1zM33 36h1v1h-1zM34 35h1v1h-1zM34 34h1v1h-1zM35 33h1v1h-1zM44 40h1v1h-1zM44 41h1v1h-1zM45 42h1v1h-1zM45 43h1v1h-1z'
];
// The last stage: the crack opens into a dark gap, and two eyes peek through it.
const PIX_GAP =
  'M26 38h1v1h-1zM26 39h1v1h-1zM27 38h1v1h-1zM27 39h1v1h-1zM28 38h1v1h-1zM28 39h1v1h-1zM29 38h1v1h-1zM29 39h1v1h-1zM30 38h1v1h-1zM30 39h1v1h-1zM31 38h1v1h-1zM31 39h1v1h-1zM32 38h1v1h-1zM32 39h1v1h-1zM33 38h1v1h-1zM33 39h1v1h-1zM34 38h1v1h-1zM34 39h1v1h-1zM35 38h1v1h-1zM35 39h1v1h-1zM36 38h1v1h-1zM36 39h1v1h-1zM37 38h1v1h-1zM37 39h1v1h-1z';
const PIX_EYES = 'M29 38h1v1h-1zM34 38h1v1h-1z';
// Whether Inky is drawn from pixel art on this device (Inky's room › How Inky looks).
const pixOn = () => LOOK.pixel === true;
// The pixel sprite for a form, when there is one and pixel art is on ('' otherwise).
const pixFor = f => (pixOn() && PIXEL[f]) || '';
// The pixel egg at crack stage k: the sprite, the cracks so far, and at the last stage the eyes peeking through.
function pixEggSVG(look, k) {
  return (
    '<svg class="petsvg egg pix' +
    (k >= 2 ? ' wobble' : '') +
    '" viewBox="0 0 160 160" role="img" aria-label="An ink egg' +
    (k ? ', starting to crack' : '') +
    '"><g class="eggg"><g transform="scale(2.5)" shape-rendering="crispEdges">' +
    '<image href="' +
    PIXEL.egg +
    '" width="64" height="64"/>' +
    (k ? '<path class="pxcrack" d="' + PIX_CRACKS[k] + (k === 3 ? PIX_GAP : '') + '"/>' : '') +
    (k === 3 ? '<path class="pxeye" d="' + PIX_EYES + '"/>' : '') +
    '</g></g></svg>'
  );
}
