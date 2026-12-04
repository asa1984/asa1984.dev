import { encode } from "uqr";

/** The quiet zone the QR code spec asks for around the code, in modules. */
const quietZone = 4;

/**
 * The dark modules of a QR code as an SVG path, one unit per module. Each row's runs of dark
 * modules become one rectangle, which keeps the path short.
 */
export const qrCodePath = (data: readonly (readonly boolean[])[]): string => {
  const rects: string[] = [];
  for (const [y, row] of data.entries()) {
    let x = 0;
    while (x < row.length) {
      if (row[x] !== true) {
        x += 1;
        continue;
      }
      const start = x;
      while (row[x] === true) {
        x += 1;
      }
      rects.push(`M${String(start)} ${String(y)}h${String(x - start)}v1H${String(start)}z`);
    }
  }
  return rects.join("");
};

/**
 * A QR code of `text` as a standalone SVG document, `dark` modules on `light` with the quiet zone
 * around them, so that it scans the same whatever page it is put on.
 */
export const qrCodeSvg = ({
  text,
  dark,
  light,
}: {
  text: string;
  /** The color of the dark modules. */
  dark: string;
  /** The color of the background and the quiet zone. */
  light: string;
}): string => {
  // M recovers from 15% damage, which a phone screen with glare or a smudge needs.
  const { size, data } = encode(text, { ecc: "M", border: 0 });
  const side = String(size + quietZone * 2);
  const origin = String(-quietZone);
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${origin} ${origin} ${side} ${side}" shape-rendering="crispEdges">`,
    `<rect x="${origin}" y="${origin}" width="${side}" height="${side}" fill="${light}"/>`,
    `<path d="${qrCodePath(data)}" fill="${dark}"/>`,
    "</svg>",
  ].join("");
};

/** `svg` as a `data:` URL for an `<img>`. */
export const svgDataUrl = (svg: string): string => `data:image/svg+xml,${encodeURIComponent(svg)}`;
