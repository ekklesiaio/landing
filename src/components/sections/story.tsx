import { useTranslations } from "next-intl";
import { container, Eyebrow, sectionPadding, sectionTitle, WithBrandName } from "../typography";

const paragraphs = ["p1", "p2", "p3"] as const;

export function Story() {
  const t = useTranslations("story");

  return (
    <section id="story" aria-labelledby="story-title" className={sectionPadding}>
      <div className={`${container} flex flex-col gap-[clamp(40px,5vw,64px)]`}>
        <div className="flex flex-wrap items-start gap-[clamp(24px,5vw,72px)]">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
            <Eyebrow>
              <WithBrandName text={t("eyebrow")} />
            </Eyebrow>
            <h2 id="story-title" className={`${sectionTitle} text-navy-900`}>
              {t("title")}
            </h2>
            <p className="m-0 text-[15px] text-muted">
              <em>{t("nameNote")}</em>
            </p>
          </div>
          <div className="flex min-w-0 flex-[1_1_500px] flex-col gap-4 pt-2">
            {paragraphs.map((key) => (
              <p key={key} className="m-0 text-[19px] text-pretty text-ink">
                {t(key)}
              </p>
            ))}
            <p className="m-0 text-[15px] font-semibold text-navy-900">{t("signature")}</p>
          </div>
        </div>

        <p className="m-0 rounded-panel border border-line bg-surface p-[clamp(28px,3.5vw,40px)] font-display text-display-sm text-pretty text-navy-900">
          {t("stewardship")}
        </p>
      </div>
    </section>
  );
}
