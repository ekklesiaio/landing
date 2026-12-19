import type { Metadata } from "next";
import { ClosingCta } from "@/components/sections/closing-cta";
import { Hero } from "@/components/sections/hero";
import { Leaders } from "@/components/sections/leaders";
import { Next } from "@/components/sections/next";
import { Origin } from "@/components/sections/origin";
import { Pastors } from "@/components/sections/pastors";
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
        <Next />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
