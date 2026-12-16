"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/ui/PageHero";

export default function ClientsHeroSection() {
  return (
    <PageHero className="pt-16 pb-20 md:pt-28 md:pb-24">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <p className="text-xs text-[#6CB4FF] font-semibold tracking-widest uppercase mb-4">
            Klientai
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 text-balance max-w-3xl mx-auto leading-[1.07]">
            Mūsų patirtis
          </h1>
          <p className="text-lg md:text-xl text-[#AAAAAA] max-w-2xl mx-auto leading-relaxed">
            Daugybė įmonių pasitiki mūsų sprendimais. 
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-14"
        >
          {[
            { value: "18+", label: "metų patirtis" },
            { value: "3000+", label: "įgyvendintų projektų" },
            { value: "96%", label: "klientų rekomenduoja" },
            { value: "4.8★", label: "vidutinis įvertinimas" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-bold text-white tracking-tight">{s.value}</p>
              <p className="text-xs text-[#AAAAAA] mt-1">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </PageHero>
  );
}
