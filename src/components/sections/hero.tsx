import { useLocale, useTranslations } from "next-intl";
import { PhoneScreen, ScreenImage } from "../phone-screen";
import { container } from "../typography";
import { WaitlistForm } from "../waitlist-form";

type Step = { title: string; body: string };

// Layout: `.hero-grid` in globals.css places the parts by grid area. From 1024px the phone
// sits beside the text and steps 1–3, with the form as its own block below them (spec
// decision 13); 768–1023px puts the phone beside the steps under the form; below 768px it's
// one column: H1, lead, form, phone, and no steps (page budget; Luis, Dec 18, 2026). Only the form is focusable, so the visual order
// never changes the tab order.
export function Hero() {
  const t = useTranslations("hero");
  const example = useTranslations("example");
  const locale = useLocale();
  const steps = t.raw("steps") as Step[];

  return (
    <section
      aria-labelledby="hero-title"
      className="px-6 pt-[clamp(32px,4vw,56px)] pb-[clamp(64px,9vw,120px)]"
    >
      <div className={`${container} hero-grid`}>
        <p className="m-0 text-[15px] font-medium text-pretty text-muted [grid-area:origin]">
          {t("origin")}
        </p>

        <h1
          id="hero-title"
          className="m-0 font-display text-display-xl font-medium text-balance text-navy-900 [grid-area:title]"
        >
          {t("titleA")}
          {/* The page's only italic (decision 14). */}
          <em className="font-normal italic">{t("titleEm")}</em>
        </h1>

        <p className="m-0 max-w-[680px] text-lead text-pretty text-ink [grid-area:lead]">
          {t("lead")}
        </p>

        <ol
          aria-label={t("stepsLabel")}
          className="m-0 max-w-[720px] list-none p-0 [grid-area:steps] max-md:hidden"
        >
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4 border-t border-line py-3 last:border-b">
              <span
                aria-hidden="true"
                className={`flex size-8 flex-none items-center justify-center rounded-full border-2 border-navy-900 text-[15px] font-bold ${
                  i === 0 ? "bg-navy-900 text-white" : "text-navy-900"
                }`}
              >
                {i + 1}
              </span>
              <div className="flex flex-col gap-0.5">
                <p className="m-0 text-[17px] leading-snug font-semibold text-navy-900">
                  {step.title}
                </p>
                <p className="m-0 text-[15px] leading-[1.45] text-pretty text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* The block's one prompt is the form's own label, so the input is named by it. */}
        <div id="waitlist" className="max-w-[560px] [grid-area:form]">
          <WaitlistForm variant="light" source="hero" label={t("formLine")} />
        </div>

        {/* The Ponte al día prompt that opens a new report. Below 768px it's the LCP, so it
            loads eagerly. */}
        <PhoneScreen caption={example("caption")} className="[grid-area:phone]">
          <ScreenImage
            locale={locale}
            name="catch-up-prompt"
            kind="phone"
            alt={example("catchUpAlt")}
            sizes="320px"
            eager
          />
        </PhoneScreen>
      </div>
    </section>
  );
}
