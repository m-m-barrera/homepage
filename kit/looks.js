// Four looks for the client's photo, so it can sit better with their design. The colours are changed here on their device.
export const LOOKS = { original: 'Original', warm: 'Warm', soft: 'Soft', bw: 'Black and white' };

const CHANGE = {
  // golden, a little faded
  warm: (r, g, b, l) => [r * .82 + l * .18 + 16, g * .84 + l * .16 + 5, b * .78 + l * .14 + 4],
  // lighter shadows, quieter colours
  soft: (r, g, b, l) => [(r * .68 + l * .32) * .8 + 50, (g * .68 + l * .32) * .8 + 47, (b * .68 + l * .32) * .8 + 46],
  bw: (r, g, b, l) => { const v = (l - 128) * 1.08 + 130; return [v, v, v]; }
};

// source: a canvas or picture. Gives a new canvas and leaves the source as it was.
export function dress(source, look) {
  const c = document.createElement('canvas'); c.width = source.naturalWidth || source.width; c.height = source.naturalHeight || source.height;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(source, 0, 0);
  const change = Object.hasOwn(CHANGE, look) && CHANGE[look];
  if (change) {
    const all = x.getImageData(0, 0, c.width, c.height), d = all.data;   // rounded and kept between 0 and 255 by the browser
    for (let i = 0; i < d.length; i += 4) { const r = d[i], g = d[i + 1], b = d[i + 2]; [d[i], d[i + 1], d[i + 2]] = change(r, g, b, r * .299 + g * .587 + b * .114); }
    x.putImageData(all, 0, 0);
  }
  return c;
}
