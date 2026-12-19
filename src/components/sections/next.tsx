import { useTranslations } from "next-intl";
import { pendingStepShipped } from "@/lib/product-status";
import { container, sectionPadding, sectionTitle } from "../typography";

// Section 4 · Lo que viene (spec "The page, top to bottom"): short, clearly labelled blocks
// for what isn't built (decision 4). Próximamente for leaders (only while the "update what's
// pending" step hasn't shipped), Próximamente for Guests, and Planeado for AI with its three
// promises and one example card. No nav link and no feature grid for AI.

type Trust = { title: string; body: string };

/** The small status label on each block: plain text, not a pill (critique F12). */
function Status({ children }: { children: string }) {
  return <p className="m-0 text-sm font-semibold text-gold-800">{children}</p>;
}

const block =
  "flex flex-col gap-3 rounded-card border border-line bg-surface p-[clamp(24px,3vw,32px)]";

export function Next() {
  const t = useTranslations("next");
  const trust = t.raw("trust") as Trust[];

  return (
    <section id="next" aria-labelledby="next-title" className={sectionPadding}>
      <div className={`${container} flex flex-col gap-[clamp(32px,5vw,56px)]`}>
        <header className="flex max-w-[760px] flex-col gap-4">
          <h2 id="next-title" className={`${sectionTitle} text-navy-900`}>
            {t("title")}
          </h2>
          <p className="m-0 text-lead text-pretty text-ink">{t("intro")}</p>
        </header>

        <div className={`grid gap-5 ${pendingStepShipped ? "" : "md:grid-cols-2"}`}>
          {!pendingStepShipped && (
            <div className={block}>
              <Status>{t("leadersLabel")}</Status>
              <h3 className="m-0 text-[20px] leading-snug font-semibold text-navy-900">
                {t("leadersTitle")}
              </h3>
              <p className="m-0 text-[17px] text-pretty text-ink">{t("leadersBody")}</p>
            </div>
          )}
          <div className={block}>
            <Status>{t("guestsLabel")}</Status>
            <h3 className="m-0 text-[20px] leading-snug font-semibold text-navy-900">
              {t("guestsTitle")}
            </h3>
            <p className="m-0 text-[17px] text-pretty text-ink">{t("guestsBody")}</p>
          </div>
        </div>

        <div className="grid items-start gap-[clamp(28px,4vw,56px)] rounded-panel bg-navy-50 p-[clamp(24px,4vw,48px)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-4">
            <Status>{t("aiLabel")}</Status>
            <h3 className="m-0 font-display text-display-sm font-medium text-balance text-navy-900">
              {t("aiTitle")}
            </h3>
            <p className="m-0 text-[17px] text-pretty text-ink">{t("aiBody")}</p>
            <ul className="m-0 flex list-none flex-col gap-3 p-0 pt-2">
              {trust.map((item) => (
                <li key={item.title} className="flex gap-3 text-[16px] text-pretty text-ink">
                  <span
                    aria-hidden="true"
                    className="mt-[0.7em] h-0.5 w-3 flex-none rounded-full bg-gold-500"
                  />
                  <span>
                    <strong className="font-semibold text-navy-900">{item.title}</strong>{" "}
                    {item.body}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* The one example card the spec allows: a planned feature, labelled as one. Its
              buttons are a picture of the feature, not controls, so they're hidden from
              assistive tech and can't be focused. Hidden on phones, where the promises carry
              the point (page budget; Luis, Dec 18, 2026). */}
          <figure className="m-0 flex flex-col gap-3 max-md:hidden">
            <div className="flex flex-col gap-4 rounded-card border border-line bg-surface p-6 shadow-[0_18px_40px_-28px_rgb(11_35_65/0.35)]">
              <p className="m-0 text-sm font-semibold text-navy-900">{t("cardLabel")}</p>
              <p className="m-0 font-display text-[21px] leading-snug font-medium text-pretty text-navy-900">
                {t("cardPrayer")}
              </p>
              <div aria-hidden="true" className="flex gap-2.5 pt-1">
                <span className="inline-flex min-h-10 items-center rounded-control border border-line-strong px-4 text-[15px] font-semibold text-navy-900">
                  {t("cardEdit")}
                </span>
                <span className="inline-flex min-h-10 items-center rounded-control bg-navy-900 px-4 text-[15px] font-semibold text-white">
                  {t("cardApprove")}
                </span>
              </div>
            </div>
            <figcaption className="text-sm text-muted">{t("cardCaption")}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
