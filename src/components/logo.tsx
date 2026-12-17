import type { SVGProps } from "react";

// Inline so the wordmark <text> uses the page's loaded Newsreader (docs/DESIGN.md §3.4).
// The main color is currentColor; the cross is always gold. "IO" is deep gold on light
// backgrounds (gold never carries text on a light ground) and bright gold on navy.

type Variant = "light" | "dark";

const variantColor: Record<Variant, string> = {
  light: "text-navy-900",
  dark: "text-white",
};

const accentFill: Record<Variant, string> = {
  light: "fill-gold-800",
  dark: "fill-gold-500",
};

/**
 * The mark's shapes, drawn in a 0–80 box. `color` defaults to currentColor; the cross is
 * gold unless `crossColor` is given. Pass both as hex where CSS isn't available (next/og).
 */
export function MarkPaths({
  color = "currentColor",
  crossColor,
}: {
  color?: string;
  crossColor?: string;
}) {
  return (
    <>
      <path
        d="M22 42V27c0-4 2-7 5-9l13-9 13 9c3 2 5 5 5 9v15"
        fill="none"
        stroke={color}
        strokeWidth={5.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 7v16M34 15h12"
        fill="none"
        {...(crossColor ? { stroke: crossColor } : { className: "stroke-gold-500" })}
        strokeWidth={5.5}
        strokeLinecap="round"
      />
      <circle cx="40" cy="30" r="4.2" fill={color} />
      <circle cx="29" cy="32" r="3.2" fill={color} />
      <circle cx="51" cy="32" r="3.2" fill={color} />
      <path d="M32 48c0-7 3.3-11 8-11s8 4 8 11" fill={color} />
      <path
        d="M23 47c0-5 2.3-8 6-8 2.2 0 3.8 1.1 4.8 3.1"
        fill="none"
        stroke={color}
        strokeWidth={4.5}
        strokeLinecap="round"
      />
      <path
        d="M57 47c0-5-2.3-8-6-8-2.2 0-3.8 1.1-4.8 3.1"
        fill="none"
        stroke={color}
        strokeWidth={4.5}
        strokeLinecap="round"
      />
    </>
  );
}

/** Mark + wordmark lockup. Decorative by default; label the surrounding link. */
export function Logo({
  variant = "light",
  className = "",
  ...props
}: { variant?: Variant } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="46 28 354 54"
      width="172"
      height="26"
      aria-hidden="true"
      focusable="false"
      className={`${variantColor[variant]} ${className}`}
      {...props}
    >
      {/* Scale 1: the mark's bottom sits on the text baseline (y 77), its roof on the cap
          height and the cross tip at the ascenders, so mark and letters read as one line. */}
      <g transform="translate(31.25 27.75)">
        <MarkPaths />
      </g>
      <text x="105" y="77" fontSize="58" letterSpacing="-1" className="font-display font-semibold">
        <tspan fill="currentColor">Ekklesia</tspan>
        <tspan className={accentFill[variant]}>IO</tspan>
      </text>
    </svg>
  );
}

/** The mark alone (closing CTA). */
export function LogoMark({
  variant = "light",
  className = "",
  ...props
}: { variant?: Variant } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      className={`${variantColor[variant]} ${className}`}
      {...props}
    >
      <g transform="translate(10 10)">
        <MarkPaths />
      </g>
    </svg>
  );
}
