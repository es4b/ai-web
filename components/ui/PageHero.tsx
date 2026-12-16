import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Vidinių puslapių hero: tas pats fonas kaip pagrindiniame puslapyje
 * (bg6.jpg + 55 % juodas sluoksnis), bet kompaktiško aukščio.
 * `mt-16` palieka vietos fiksuotam headeriui, kaip ir pagrindiniame hero.
 */
export default function PageHero({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`relative w-full overflow-hidden mt-16 ${className}`}>
      <Image
        src="/images/bg6.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center" }}
      />
      <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.55)" }} aria-hidden />
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8">{children}</div>
    </section>
  );
}
