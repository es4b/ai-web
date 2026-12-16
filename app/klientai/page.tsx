import type { Metadata } from "next";
import ClientsHeroSection from "@/components/sections/klientai/ClientsHeroSection";
import LogosSection from "@/components/sections/klientai/LogosSection";
import ClientsCtaSection from "@/components/sections/klientai/ClientsCtaSection";

export const metadata: Metadata = {
  title: "Klientai — kas mumis pasitiki",
  description:
    "UAB ES4B klientai ir projektų patirtis: B2B įmonės, kurios pasitiki mūsų AI ir procesų automatizavimo sprendimais.",
  keywords: [
    "AI automatizavimo sėkmės istorijos",
    "B2B AI rezultatai Lietuva",
    "procesų automatizavimo atvejai",
    "verslo automatizavimo ROI",
  ],
  openGraph: {
    title: "Klientai | MAXY.LT",
    description:
      "80+ B2B įmonių pasitiki MAXY.LT AI ir procesų automatizavimo sprendimais.",
    url: "https://maxy.lt/klientai",
  },
  alternates: { canonical: "https://maxy.lt/klientai" },
};

export default function KlientaiPage() {
  return (
    <>
      <ClientsHeroSection />
      <LogosSection />
      <ClientsCtaSection />
    </>
  );
}
