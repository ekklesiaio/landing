import { useTranslations } from "next-intl";
import { container } from "../typography";
import { WaitlistForm } from "../waitlist-form";

// Closing form (spec "Submit: join the list"): the second WaitlistForm, unchanged
// (source "cta"), with an honest line about what happens next. Not the old centred dark CTA
// with a logo and an italic tail (critique): the heading is plain and left-aligned, and the
// form sits in its own column.
//
// Room for a second call to action: the right column is a stack of actions. A pilot signup
// can be added later as a second item under the form, with no other layout change.

export function Closing() {
  const t = useTranslations("closing");

  return (
    <section
      id="join"
      aria-labelledby="closing-title"
      className="bg-navy-900 px-6 py-[clamp(64px,9vw,112px)] text-white"
    >
      <div
        className={`${container} grid items-start gap-[clamp(32px,5vw,72px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)]`}
      >
        <div className="flex max-w-[620px] flex-col gap-5">
          <h2
            id="closing-title"
            className="m-0 font-display text-display-md font-medium text-balance text-white"
          >
            {t("title")}
          </h2>
          <p className="m-0 text-[18px] text-pretty text-on-dark">{t("body")}</p>
        </div>

        <div className="flex flex-col gap-5">
          {/* No card around the form: its success box on navy is navy-800 already. */}
          <WaitlistForm variant="dark" source="cta" />
          {/* A second action (pilot signup) goes here when it exists. */}
        </div>
      </div>
    </section>
  );
}
