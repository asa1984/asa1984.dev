import { encode } from "uqr";
import { describe, expect, test } from "vite-plus/test";

import { qrCodePath, qrCodeSvg, svgDataUrl } from "./qr.ts";

/** Fills a grid from the rectangles `qrCodePath` writes, the way an SVG renderer would. */
const rasterize = ({ size, path }: { size: number; path: string }): boolean[][] => {
  const grid = Array.from({ length: size }, () => Array.from({ length: size }, () => false));
  for (const [, x, y, width] of path.matchAll(/M(\d+) (\d+)h(\d+)v1H\d+z/gu)) {
    for (let dx = 0; dx < Number(width); dx += 1) {
      const row = grid[Number(y)];
      if (row !== undefined) {
        row[Number(x) + dx] = true;
      }
    }
  }
  return grid;
};

const text = "https://asa1984.dev/card";

describe("qrCodePath", () => {
  test("暗いモジュールだけを塗る", () => {
    const { size, data } = encode(text, { ecc: "M", border: 0 });

    expect(rasterize({ size, path: qrCodePath(data) })).toStrictEqual(data);
  });

  test("行ごとに連続した暗いモジュールを 1 つの矩形にまとめる", () => {
    expect(
      qrCodePath([
        [true, true, false, true],
        [false, true, true, true],
      ]),
    ).toBe("M0 0h2v1H0zM3 0h1v1H3zM1 1h3v1H1z");
  });
});

describe("qrCodeSvg", () => {
  test("コードの周りに 4 モジュールの余白を付ける", () => {
    const { size } = encode(text, { ecc: "M", border: 0 });

    expect(qrCodeSvg({ text, dark: "#222", light: "#f2f2f2" })).toContain(
      `viewBox="-4 -4 ${String(size + 8)} ${String(size + 8)}"`,
    );
  });

  test("背景と暗いモジュールを指定した色で塗る", () => {
    const svg = qrCodeSvg({ text, dark: "#222", light: "#f2f2f2" });

    expect(svg).toMatch(/<rect [^>]*fill="#f2f2f2"\/>/u);
    expect(svg).toMatch(/<path [^>]*fill="#222"\/>/u);
  });
});

describe("svgDataUrl", () => {
  test("SVG を img で読める data URL にする", () => {
    expect(svgDataUrl('<svg a="#"/>')).toBe("data:image/svg+xml,%3Csvg%20a%3D%22%23%22%2F%3E");
  });
});
