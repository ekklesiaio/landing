import Image from "next/image";
import type { ReactNode } from "react";

/**
 * One staff-app screenshot from `public/screens/{locale}/` (how to retake them:
 * docs/SCREENS.md), to pass as a frame's children. Phone files are 480×1039 and desktop
 * files 1280×800, the frames' own ratios, so `object-cover` crops nothing visible.
 */
export function ScreenImage({
  locale,
  name,
  kind,
  alt,
  sizes,
  eager = false,
}: {
  locale: string;
  name: string;
  kind: "phone" | "desktop";
  alt: string;
  sizes: string;
  /** For the hero's screen, the mobile LCP. Next 16 deprecates `priority`. */
  eager?: boolean;
}) {
  const [width, height] = kind === "phone" ? [480, 1039] : [1280, 800];
  return (
    <Image
      src={`/screens/${locale}/${name}.webp`}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      quality={60}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className="size-full object-cover object-top"
    />
  );
}

/**
 * A phone frame around one staff-app screenshot, with the example-data caption under it
 * (spec decision 9). The screen keeps the screenshots' 390×844 ratio.
 *
 * While the screen is a placeholder (no `children`), the figure is hidden from assistive
 * tech: an empty frame captioned "Example data" says nothing. With a screenshot, pass the
 * image (with its alt text) as children and the figure is announced as usual.
 */
export function PhoneScreen({
  caption,
  children,
  className = "",
}: {
  caption: string;
  children?: ReactNode;
  className?: string;
}) {
  const placeholder = children == null;

  return (
    <figure
      className={`m-0 flex flex-col items-center gap-3 ${className}`}
      aria-hidden={placeholder ? true : undefined}
    >
      <div className="w-full max-w-[340px] overflow-hidden rounded-[44px] border-[10px] border-navy-900 bg-surface shadow-[0_24px_48px_-24px_rgb(11_35_65/0.35)]">
        <div className="aspect-[390/844] w-full">
          {placeholder ? <div className="size-full bg-navy-50" /> : children}
        </div>
      </div>
      <figcaption className="text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

/**
 * The same, for a desktop screenshot of an elder's screen (spec: elder screens are taken at
 * desktop width): a plain bordered frame in a 1440×900 ratio. Same placeholder rule as
 * `PhoneScreen`.
 */
export function DesktopScreen({
  caption,
  children,
  className = "",
}: {
  caption: string;
  children?: ReactNode;
  className?: string;
}) {
  const placeholder = children == null;

  return (
    <figure
      className={`m-0 flex flex-col gap-3 ${className}`}
      aria-hidden={placeholder ? true : undefined}
    >
      <div className="w-full overflow-hidden rounded-card border border-line-strong bg-surface shadow-[0_24px_48px_-28px_rgb(11_35_65/0.3)]">
        <div className="aspect-[1440/900] w-full">
          {placeholder ? <div className="size-full bg-navy-50" /> : children}
        </div>
      </div>
      <figcaption className="text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}
