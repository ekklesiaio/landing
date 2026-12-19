import type { Metadata } from "next";
import { AiInsights } from "@/components/sections/ai-insights";
import { ClosingCta } from "@/components/sections/closing-cta";
import { Hero } from "@/components/sections/hero";
import { Leaders } from "@/components/sections/leaders";
import { Origin } from "@/components/sections/origin";
import { Pastors } from "@/components/sections/pastors";
import { Philosophy } from "@/components/sections/philosophy";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/site-header";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;

  return {
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", es: "/es", "x-default": "/" },
    },
  };
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Origin />
        <Leaders />
        <Pastors />
        <AiInsights />
        <Philosophy />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
