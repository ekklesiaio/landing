import { useLocale, useTranslations } from "next-intl";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

// In page order (spec decision 15). The targets are the redesigned sections 1–3.
const navLinks = [
  { href: "#story", key: "story" },
  { href: "#leaders", key: "leaders" },
  { href: "#pastors", key: "pastors" },
] as const;

export function SiteHeader() {
  const t = useTranslations("nav");
  const links = useTranslations("header");
  // Anchors point at the locale home so they also work from other pages (privacy,
  // confirm). On the home page itself they stay same-document jumps.
  const home = `/${useLocale()}`;

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-2 px-4 py-3 min-[380px]:px-6 sm:gap-3">
        <a
          href={`${home}#top`}
          aria-label="EkklesiaIO"
          className="flex items-center rounded-control outline-none focus-visible:shadow-focus"
        >
          {/* The full lockup at every width, so phones see the name too (review, Dec 19, 2026).
              Below sm it's 20px tall (132px wide) beside the short CTA; under 380px the padding
              drops to 16px, so logo, switcher and CTA stay on one row down to 360px. */}
          <Logo className="h-5 w-auto sm:h-[26px]" />
        </a>
        <nav
          aria-label={t("primaryLabel")}
          className="flex flex-wrap items-center gap-x-2 gap-y-3 sm:gap-x-3 md:gap-x-6"
        >
          {/* Section links show from 1024px: at 768px the three links, switcher and
              CTA don't fit beside the logo in either language (stage 2 check), so the
              header is one row at every width. */}
          <div className="hidden items-center gap-x-6 lg:flex">
            {navLinks.map(({ href, key }) => (
              <a
                key={key}
                href={`${home}${href}`}
                className="rounded-sm text-[15px] font-medium text-ink no-underline outline-none hover:text-navy-900 focus-visible:shadow-focus"
              >
                {links(key)}
              </a>
            ))}
          </div>
          <LanguageSwitcher />
          <a
            href={`${home}#waitlist`}
            className="inline-flex min-h-11 items-center rounded-control bg-navy-900 px-3.5 text-[15px] font-semibold text-white no-underline outline-none hover:bg-navy-800 focus-visible:shadow-focus sm:px-[18px]"
          >
            <span className="sm:hidden">{t("ctaShort")}</span>
            <span className="hidden sm:inline">{t("cta")}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
