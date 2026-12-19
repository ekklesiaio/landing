import { useLocale, useTranslations } from "next-intl";
import { pendingStepShipped } from "@/lib/product-status";
import { PhoneScreen, ScreenImage } from "../phone-screen";
import { container, sectionPadding, sectionTitle } from "../typography";

// Section 2 · Para líderes (spec "The page, top to bottom"): the report as an assistant to
// each group leader, in the order a leader meets each part while reporting, then the
// support around it. One phone screen for the whole section (page budget: about 6
// screenshots per language). No eyebrow, no icons; headings plain (decision 14).

type Item = { title: string; body: string };

export function Leaders() {
  const t = useTranslations("leaders");
  const example = useTranslations("example");
  const locale = useLocale();
  const items = t.raw("items") as Item[];
  const support = t.raw("support") as string[];

  return (
    <section id="leaders" aria-labelledby="leaders-title" className={sectionPadding}>
      <div className={`${container} flex flex-col gap-[clamp(40px,6vw,72px)]`}>
        <header className="flex max-w-[760px] flex-col gap-5">
          <h2 id="leaders-title" className={`${sectionTitle} text-navy-900`}>
            {t("title")}
          </h2>
          <p className="m-0 text-lead text-pretty text-ink">{t("intro")}</p>
        </header>

        <div className="grid items-start gap-[clamp(32px,5vw,72px)] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-cols-[340px_minmax(0,1fr)]">
          {/* The attendance list, where the leader sees who has missed the last meetings.
              Sticky beside the list from 768px. */}
          <PhoneScreen
            caption={example("caption")}
            className="max-md:mx-auto max-md:w-full max-md:max-w-[240px] md:sticky md:top-24"
          >
            <ScreenImage
              locale={locale}
              name="attendance"
              kind="phone"
              alt={example("attendanceAlt")}
              // 200px, not the frame's 220: at a 1.75× phone that still picks the 384w
              // file instead of jumping to 640w (it loads before the hero's paint).
              sizes="(min-width: 768px) 320px, 200px"
            />
          </PhoneScreen>

          <div className="flex flex-col gap-[clamp(40px,5vw,56px)]">
            <ul className="m-0 list-none p-0">
              {items.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col gap-2 border-t border-line py-[clamp(20px,2.5vw,28px)] last:border-b"
                >
                  <h3 className="m-0 text-[20px] leading-snug font-semibold text-balance text-navy-900">
                    {item.title}
                  </h3>
                  <p className="m-0 max-w-[620px] text-[17px] text-pretty text-ink">{item.body}</p>
                </li>
              ))}
              {pendingStepShipped && (
                <li className="flex flex-col gap-2 border-t border-line py-[clamp(20px,2.5vw,28px)] last:border-b">
                  <h3 className="m-0 text-[20px] leading-snug font-semibold text-navy-900">
                    {t("pending.title")}
                  </h3>
                  <p className="m-0 max-w-[620px] text-[17px] text-pretty text-ink">
                    {t("pending.body")}
                  </p>
                </li>
              )}
            </ul>

            {/* Hidden on phones to keep the page within budget (Luis, Dec 18, 2026). */}
            <div className="flex flex-col gap-4 rounded-panel bg-navy-50 p-[clamp(24px,3vw,36px)] max-md:hidden">
              <h3 className="m-0 font-display text-display-sm font-medium text-navy-900">
                {t("supportTitle")}
              </h3>
              <ul className="m-0 grid list-none gap-x-8 gap-y-3 p-0 lg:grid-cols-2">
                {support.map((line) => (
                  <li key={line} className="flex gap-3 text-[16px] text-pretty text-ink">
                    <span
                      aria-hidden="true"
                      className="mt-[0.7em] h-0.5 w-3 flex-none rounded-full bg-gold-500"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Slot for leaders' testimonials, with name and photo (decision 6): they go here,
            below the list, where they carry most weight. None exist yet, so nothing renders.
            Each needs written permission, its words in both message files and a photo;
            never draft a quote for anyone. */}
      </div>
    </section>
  );
}
