"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/ui/PageHero";

export default function ContactHeroSection() {
  return (
    <PageHero className="pt-16 pb-16 md:pt-28 md:pb-20">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <p className="text-xs text-[#6CB4FF] font-semibold tracking-widest uppercase mb-4">
            Kontaktai
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-5 text-balance max-w-2xl mx-auto leading-[1.07]">
            Pradėkime pokalbį apie Jūsų verslą
          </h1>
          <p className="text-lg text-[#AAAAAA] max-w-xl mx-auto leading-relaxed">
            Užpildykite formą arba susisiekite tiesiogiai. Atsakome per 24 darbo valandas
            ir pasiūlome nemokamą proceso auditą.
          </p>
        </motion.div>
      </div>
    </PageHero>
  );
}
