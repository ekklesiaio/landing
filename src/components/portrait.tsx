import Image from "next/image";

/**
 * A person's small round portrait beside their name (the letter's signature, Francisco's
 * quote). The files in `public/people/` are 192px WebP (3× the largest use), cropped square
 * and already compressed, so they skip the image optimizer (and its `images.qualities`
 * list). Decorative: the name is next to it, so the alt is empty. Real people only, each
 * with permission (spec decision 6).
 */
export function Portrait({ src, size }: { src: string; size: 48 | 64 }) {
  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      unoptimized
      loading="lazy"
      className="shrink-0 rounded-full bg-navy-50 object-cover"
    />
  );
}
