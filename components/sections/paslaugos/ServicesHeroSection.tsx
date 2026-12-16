"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import {
  MessageSquare, BarChart2, FileText, ShoppingCart,
  Megaphone, LineChart, Settings, Sparkles,
  type LucideIcon,
} from "lucide-react";

interface Anchor {
  icon: LucideIcon;
  label: string;
  href: string;
}

const anchors: Anchor[] = [
  { icon: MessageSquare, label: "Klientų aptarnavimas",    href: "#klientu-aptarnavimas" },
  { icon: BarChart2,     label: "Pardavimų automatizavimas", href: "#pardavimai" },
  { icon: FileText,      label: "Dokumentų apdorojimas",   href: "#dokumentai" },
  { icon: ShoppingCart,  label: "E. komercija",            href: "#ekomercija" },
  { icon: Megaphone,     label: "Marketingas",             href: "#marketingas" },
  { icon: LineChart,     label: "Duomenų analitika",       href: "#analitika" },
  { icon: Settings,      label: "Vidiniai procesai",       href: "#procesai" },
  { icon: Sparkles,      label: "Individualūs sprendimai", href: "#individualus" },
];

function ServiceCard({ anchor, active, onActivate }: {
  anchor: Anchor;
  active: boolean;
  onActivate: () => void;
}) {
  const Icon = anchor.icon;
  return (
    <Link
      href={anchor.href}
      onClick={onActivate}
      className={[
        "group relative flex flex-col items-center justify-center gap-3",
        "rounded-2xl border px-3 py-5 text-center",
        "transition-all duration-200 ease-out cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/50",
        active
          ? "bg-white border-white"
          : [
              "bg-white/10 border-white/20 backdrop-blur-sm",
              "hover:-translate-y-px",
              "hover:bg-white/15 hover:border-white/40",
            ].join(" "),
      ].join(" ")}
    >
      <Icon
        size={22}
        strokeWidth={1.75}
        className={[
          "flex-shrink-0 transition-colors duration-200",
          active ? "text-[#1D1D1F]" : "text-white",
        ].join(" ")}
      />
      <span
        className={[
          "text-[13px] font-medium leading-snug line-clamp-2 transition-colors duration-200",
          active ? "text-[#1D1D1F]" : "text-white/85",
        ].join(" ")}
      >
        {anchor.label}
      </span>
    </Link>
  );
}

export default function ServicesHeroSection() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <PageHero className="pt-16 pb-14 md:pt-28 md:pb-[72px]">
      <div>

        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-2xl mb-10"
        >
          <p className="text-xs text-[#6CB4FF] font-semibold tracking-widest uppercase mb-3">
            Paslaugos
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-white tracking-tight leading-[1.08] mb-4 text-balance">
            AI sprendimai kiekvienam verslo procesui
          </h1>
          <p className="text-lg text-[#AAAAAA] leading-relaxed">
            Automatizuojame pardavimus, klientų aptarnavimą, dokumentų valdymą ir
            vidinius procesus. Kiekvienas sprendimas — pritaikytas Jūsų verslo
            specifikai, integruotas su esamomis sistemomis.
          </p>
        </motion.div>

        {/* Service navigation */}
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
          aria-label="Paslaugų navigacija"
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5"
        >
          {anchors.map((a) => (
            <ServiceCard
              key={a.href}
              anchor={a}
              active={active === a.href}
              onActivate={() => setActive(a.href)}
            />
          ))}
        </motion.nav>

      </div>
    </PageHero>
  );
}
