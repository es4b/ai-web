"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";

export default function AboutHeroSection() {
  return (
    <PageHero className="pt-16 pb-20 md:pt-28 md:pb-28">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="text-xs text-[#6CB4FF] font-semibold tracking-widest uppercase">
              Apie mus
            </span>
            <span className="text-white/30">·</span>
            <span className="flex items-center gap-1 text-xs text-[#AAAAAA]">
              <MapPin size={11} />
              Kaunas, Lietuva
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 text-balance leading-[1.07]">
            Mes kuriame AI, kuris dirba už Jūsų verslą
          </h1>
          <p className="text-lg md:text-xl text-[#AAAAAA] leading-relaxed mb-10 max-w-2xl">
            UAB „ES4B&ldquo; — B2B dirbtinio intelekto sprendimų įmonė.
            Jau 18 metų automatizuojame verslo procesus, kad Jūsų komanda galėtų susikoncentruoti
            į tai, kas iš tikrųjų svarbu: augimą, klientus ir strategiją.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/kontaktai"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white hover:bg-[#F5F5F7] text-[#1D1D1F] text-sm font-semibold rounded-full transition-colors duration-200"
            >
              Susisiekti su mumis
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/paslaugos"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-white text-sm font-semibold rounded-full border border-white/50 hover:border-white hover:bg-white/10 transition-colors duration-200"
            >
              Mūsų paslaugos
            </Link>
          </div>
        </motion.div>
      </div>
    </PageHero>
  );
}
