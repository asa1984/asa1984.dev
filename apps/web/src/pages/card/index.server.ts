import { defineHandler, defineHead } from "void";

import { qrCodeSvg, svgDataUrl } from "#/features/qr.ts";
import { sitePathSchema } from "#/libs/site-path.ts";
import { voidHead } from "#/libs/void-head.ts";
import { token } from "#/styled-system/tokens";

import type { Props } from "./index.island.tsx";

// Whoever scans the card should land on the production site, whichever build shows it.
const url = "https://asa1984.dev/card";

export const loader = defineHandler((): Props => ({
  url,
  // The page's own colors, so that the code sits on the card instead of a white square.
  qrSrc: svgDataUrl(
    qrCodeSvg({ text: url, dark: token("colors.black"), light: token("colors.white") }),
  ),
}));

export const head = defineHead(() =>
  voidHead({
    title: "asa1984",
    description: "asa1984's business card",
    type: "profile",
    image: {
      path: sitePathSchema.parse("/opengraph-image.jpg"),
      type: "image/jpeg",
      width: 399,
      height: 399,
    },
  }),
);
