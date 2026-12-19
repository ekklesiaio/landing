import { useLocale, useTranslations } from "next-intl";
import { DesktopScreen, ScreenImage } from "../phone-screen";
import { Portrait } from "../portrait";
import { container, sectionPadding, sectionTitle } from "../typography";

// Section 3 · Para pastores (spec "The page, top to bottom"): what reaches pastors and
// elders, told as one prayer request's journey. Luis chose the spec's 4-step fallback
// (Dec 18, 2026) to keep the page within its phone-height budget: the six `journey` items
// fold into four bands, Tuesday · Wednesday · Thursday · next Tuesday. The Wednesday and
// Thursday bands carry the section's two screens (elder screens, desktop width); the
// Tuesday bands are the leader's report, already shown in the hero and section 2.

type JourneyItem = { day: string; title: string; body: string };

// Below 768px the two Tuesday bands are hidden (page budget; Luis, Dec 18, 2026): the title
// already says "from one Tuesday to the next", and the hero and section 2 show the report.
// The Thursday band is then the last one shown, so it draws the closing border itself.
const bands = [
  { items: [0], screen: null, phone: "hidden" },
  { items: [1, 2], screen: "prayer-follow-up", phone: "shown" }, // Oración y seguimiento
  // An elder asks, the leader replies.
  { items: [3, 4], screen: "conversation", phone: "last", followUp: true },
  { items: [5], screen: null, phone: "hidden" },
] as const;

const phoneClass = { hidden: "max-md:hidden", shown: "", last: "max-md:border-b" } as const;

const screenAlt = { "prayer-follow-up": "prayerAlt", conversation: "conversationAlt" } as const;

export function Pastors() {
  const t = useTranslations("pastors");
  const example = useTranslations("example");
  const locale = useLocale();
  const journey = t.raw("journey") as JourneyItem[];

  return (
    <section
      id="pastors"
      aria-labelledby="pastors-title"
      className={`${sectionPadding} border-y border-line bg-surface`}
    >
      <div className={`${container} flex flex-col gap-[clamp(40px,6vw,64px)]`}>
        <header className="flex max-w-[760px] flex-col gap-5">
          <h2 id="pastors-title" className={`${sectionTitle} text-navy-900`}>
            {t("title")}
          </h2>
          <p className="m-0 text-lead text-pretty text-ink">{t("intro")}</p>
        </header>

        <ol className="m-0 list-none p-0">
          {bands.map((band) => {
            const items = band.items.flatMap((i) => journey[i] ?? []);
            const [first] = items;
            if (!first) return null;
            return (
              <li
                key={band.items[0]}
                className={`grid gap-x-[clamp(24px,4vw,56px)] gap-y-5 border-t border-line py-[clamp(28px,4vw,48px)] last:border-b md:grid-cols-[160px_minmax(0,1fr)] lg:grid-cols-[180px_minmax(0,1fr)_minmax(0,1.15fr)] ${phoneClass[band.phone]}`}
              >
                <p className="m-0 font-display text-[22px] leading-tight font-medium text-gold-800">
                  {first.day}
                </p>

                <div className={`flex flex-col gap-6 ${band.screen ? "" : "lg:col-span-2"}`}>
                  {items.map((item) => (
                    <div key={item.title} className="flex max-w-[560px] flex-col gap-1.5">
                      <h3 className="m-0 text-[20px] leading-snug font-semibold text-balance text-navy-900">
                        {item.title}
                      </h3>
                      <p className="m-0 text-[17px] text-pretty text-ink">{item.body}</p>
                    </div>
                  ))}
                </div>

                {band.screen && (
                  <DesktopScreen
                    caption={example("caption")}
                    // Hidden on phones: a desktop screen shrunk to ~350px can't be read,
                    // and it saves the page budget (Luis, Dec 18, 2026).
                    className="max-md:hidden md:col-start-2 lg:col-start-auto"
                  >
                    <ScreenImage
                      locale={locale}
                      name={band.screen}
                      kind="desktop"
                      alt={example(screenAlt[band.screen])}
                      sizes="(min-width: 1024px) 560px, 600px"
                    />
                  </DesktopScreen>
                )}

                {"followUp" in band && (
                  // Francisco Morraz, with his permission (decision 6). Full width under the
                  // band's text and screen, so it isn't squeezed into the text column.
                  <figure className="m-0 flex max-w-[820px] flex-col gap-3 border-l-[3px] border-gold-500 pl-[clamp(20px,3vw,28px)] md:col-[2/3] lg:col-[2/4]">
                    <blockquote className="m-0 font-display text-display-sm font-medium text-pretty text-navy-900">
                      <p className="m-0">{t("quote")}</p>
                    </blockquote>
                    <figcaption className="flex flex-col gap-1 text-[15px]">
                      <span className="flex items-center gap-3">
                        <Portrait src="/people/francisco-morraz.webp" size={48} />
                        <span className="flex flex-col">
                          <span className="font-semibold text-navy-900">{t("quoteName")}</span>
                          <span className="text-muted">{t("quoteRole")}</span>
                        </span>
                      </span>
                      <span className="text-sm text-muted">{t("quoteNote")}</span>
                    </figcaption>
                  </figure>
                )}
              </li>
            );
          })}
        </ol>

        {/* The app's own privacy line, word for word (spec, section 3). */}
        <p className="m-0 max-w-[760px] border-l-[3px] border-line-strong pl-5 text-[16px] text-pretty text-ink">
          {t("privacy")}
        </p>

        {/* Hidden on phones (page budget; Luis, Dec 18, 2026). */}
        <div className="grid gap-x-[clamp(24px,4vw,56px)] gap-y-3 rounded-panel bg-navy-50 p-[clamp(24px,3vw,36px)] max-md:hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <h3 className="m-0 font-display text-display-sm font-medium text-balance text-navy-900">
            {t("weekTitle")}
          </h3>
          <p className="m-0 text-[17px] text-pretty text-ink">{t("weekBody")}</p>
        </div>

        {/* Slot for Pastor Hamilton's quote, in his own words (decision 6). None yet, so
            nothing renders; never draft one. */}
      </div>
    </section>
  );
}
