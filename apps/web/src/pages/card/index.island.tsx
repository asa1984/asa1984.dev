import type { ReactNode } from "react";

import { IconGitHub, IconGlobe, IconScrapbox, IconX, IconZenn } from "#/components/icons.tsx";
import { css } from "#/styled-system/css";

export type Props = {
  /** The URL the QR code opens. */
  url: string;
  /** The QR code of `url`, as a `data:` URL of an SVG image. */
  qrSrc: string;
};

type Link = {
  service: string;
  handle: string;
  href: string;
  icon: ReactNode;
};

const links: Link[] = [
  { service: "Website", handle: "asa1984.dev", href: "/", icon: <IconGlobe /> },
  { service: "X", handle: "@asa_high_ost", href: "https://x.com/asa_high_ost", icon: <IconX /> },
  {
    service: "GitHub",
    handle: "asa1984",
    href: "https://github.com/asa1984",
    icon: <IconGitHub />,
  },
  { service: "Zenn", handle: "asa1984", href: "https://zenn.dev/asa1984", icon: <IconZenn /> },
  {
    service: "Scrapbox",
    handle: "asa1984",
    href: "https://scrapbox.io/asa1984",
    icon: <IconScrapbox />,
  },
];

const boxStyle = {
  backgroundColor: "white",
  border: "3px solid",
  borderColor: "black",
  borderRadius: "xl",
  boxShadow: "4px 4px 0 0 var(--colors-black)",
} as const;

const mainStyle = css({
  marginX: "auto",
  paddingX: 4,
  paddingY: 8,
  width: "full",
  maxWidth: "sm",
  minHeight: "100dvh",
  display: "grid",
  alignContent: "center",
  gap: 6,
  md: {
    maxWidth: "3xl",
    gridTemplateColumns: "1fr 1fr",
    gap: 8,
  },
});

const cardStyle = css({
  ...boxStyle,
  padding: 5,
});

const headerStyle = css({
  display: "flex",
  alignItems: "center",
  gap: 4,
});

const iconStyle = css({
  flexShrink: 0,
  width: 20,
  height: 20,
  borderRadius: "xl",
  border: "3px solid",
  borderColor: "black",
});

const handleStyle = css({
  fontSize: "4xl",
  fontWeight: "extrabold",
  lineHeight: "tight",
});

const nameStyle = css({
  fontSize: "lg",
  fontWeight: "semibold",
  color: "gray.600",
});

const infoStyle = css({
  marginTop: 5,
  paddingTop: 4,
  borderTop: "3px dashed",
  borderColor: "black",
});

const infoTagStyle = css({
  fontSize: "sm",
  fontWeight: "semibold",
  color: "gray.500",
});

const infoValueStyle = css({
  fontSize: "lg",
  fontWeight: "bold",
});

const qrFigureStyle = css({
  marginTop: 5,
  display: "grid",
  justifyItems: "center",
  gap: 2,
});

const qrStyle = css({
  width: "full",
  maxWidth: "56",
  height: "auto",
  aspectRatio: "1 / 1",
});

const qrCaptionStyle = css({
  fontFamily: "monospace",
  fontSize: "sm",
  fontWeight: "semibold",
  color: "gray.600",
});

const navStyle = css({
  md: {
    height: "full",
  },
});

const linksStyle = css({
  display: "grid",
  gap: 3,
  // Side by side with the card, the links split its height so both columns end together.
  md: {
    height: "full",
    gridAutoRows: "1fr",
  },
});

const linkStyle = css({
  ...boxStyle,
  paddingX: 4,
  paddingY: 3,
  height: "full",
  display: "grid",
  gridTemplateColumns: "auto 1fr auto",
  alignItems: "center",
  gap: 4,
  transitionDuration: "0.1s",
  transitionTimingFunction: "ease-out",
  _hover: {
    boxShadow: "6px 6px 0 0 var(--colors-black)",
  },
  // A tap presses the card into its shadow.
  _active: {
    transform: "translate(4px, 4px)",
    boxShadow: "0 0 0 0 var(--colors-black)",
  },
});

const linkIconStyle = css({
  fontSize: "2xl",
});

const linkServiceStyle = css({
  display: "block",
  fontSize: "lg",
  fontWeight: "bold",
  lineHeight: "tight",
});

const linkHandleStyle = css({
  display: "block",
  fontSize: "sm",
  fontWeight: "semibold",
  color: "gray.600",
});

const linkArrowStyle = css({
  fontSize: "xl",
  fontWeight: "bold",
});

const isExternal = (href: string): boolean => !href.startsWith("/");

/** A business card to show from a phone: who asa1984 is, a QR code of this page, and links. */
const CardPage = ({ url, qrSrc }: Props) => (
  <main className={mainStyle}>
    <section className={cardStyle} aria-label="Profile">
      <header className={headerStyle}>
        <img
          src="/images/asa1984.webp"
          width={80}
          height={80}
          alt="asa1984's icon"
          fetchPriority="high"
          decoding="async"
          className={iconStyle}
        />
        <div>
          <h1 className={handleStyle}>asa1984</h1>
          <p className={nameStyle}>Asahi Sato</p>
        </div>
      </header>
      <dl className={infoStyle}>
        <dt className={infoTagStyle}>Org</dt>
        <dd className={infoValueStyle}>HERP, Inc.</dd>
      </dl>
      <figure className={qrFigureStyle}>
        <img src={qrSrc} width={224} height={224} alt={`QR code of ${url}`} className={qrStyle} />
        <figcaption className={qrCaptionStyle}>{url.replace(/^https?:\/\//u, "")}</figcaption>
      </figure>
    </section>
    <nav aria-label="Links" className={navStyle}>
      <ul className={linksStyle}>
        {links.map(({ service, handle, href, icon }) => (
          <li key={service}>
            <a
              href={href}
              className={linkStyle}
              {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <span className={linkIconStyle} aria-hidden>
                {icon}
              </span>
              <span>
                <span className={linkServiceStyle}>{service}</span>
                <span className={linkHandleStyle}>{handle}</span>
              </span>
              <span className={linkArrowStyle} aria-hidden>
                {isExternal(href) ? "↗" : "→"}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  </main>
);

export default CardPage;
