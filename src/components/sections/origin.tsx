import { useTranslations } from "next-intl";
import { Portrait } from "../portrait";
import { container, sectionPadding, sectionTitle } from "../typography";

// Section 1 · Nuestra historia (spec "The page, top to bottom"): the founder story as a
// signed first-person letter. It replaces the old Problem and Story sections. No eyebrow,
// and the heading stays plain (decision 14).

const paragraphs = ["p1", "p2", "p3"] as const;

/**
 * Group photo slot: a Petra group meeting (spec decision 6). Empty until Luis sends one with
 * written permission; while it's null the letter takes the section alone. When it arrives:
 * put the file in `public/`, set it here with its size, add `origin.photoAlt` to both message
 * files, and render it with next/image (lazy, below the fold). No children, house exteriors
 * or street signs (decision 12). Luis's own portrait is the small one by the signature.
 */
const founderPhoto: { src: string; width: number; height: number } | null = null;

export function Origin() {
  const t = useTranslations("origin");

  return (
    <section
      id="story"
      aria-labelledby="origin-title"
      className={`${sectionPadding} border-y border-line bg-surface`}
    >
      <div
        className={`${container} grid gap-[clamp(40px,6vw,72px)] ${
          founderPhoto ? "lg:grid-cols-[minmax(0,720px)_minmax(0,1fr)]" : ""
        }`}
      >
        {/* Without a photo the letter is centred, so the section has no empty half. */}
        <article
          className={`flex w-full max-w-[720px] flex-col gap-[clamp(28px,4vw,40px)] ${
            founderPhoto ? "" : "mx-auto"
          }`}
        >
          <h2 id="origin-title" className={`${sectionTitle} text-navy-900`}>
            {t("title")}
          </h2>

          <div className="flex flex-col gap-5">
            {paragraphs.map((key) => (
              <p
                key={key}
                className="letter-settle m-0 text-[19px] leading-[1.65] text-pretty text-ink"
              >
                {t(key)}
              </p>
            ))}
          </div>

          {/* The gold rule is a ::before, not a border, so it can draw itself (globals.css). */}
          <p className="letter-rule relative m-0 pl-[calc(3px+clamp(20px,3vw,28px))] font-display text-display-sm font-medium text-pretty text-navy-900 before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-gold-500">
            {t("stewardship")}
          </p>

          <footer className="flex flex-col gap-3 border-t border-line pt-6">
            <div className="flex items-center gap-4">
              <Portrait src="/people/luis-palacios.webp" size={64} />
              <div className="flex flex-col gap-1">
                <p className="m-0 font-display text-[26px] leading-tight font-medium text-navy-900">
                  {t("signature")}
                </p>
                <p className="m-0 text-[15px] text-pretty text-muted">{t("signatureRole")}</p>
              </div>
            </div>
            <p className="m-0 text-[15px] text-muted">{t("nameNote")}</p>
          </footer>
        </article>
      </div>
    </section>
  );
}
