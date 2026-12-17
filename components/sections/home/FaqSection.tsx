import Link from "next/link";
import { ChevronDown } from "lucide-react";

export const faqs = [
  {
    q: "Kiek kainuoja AI sprendimo diegimas?",
    a: "Kaina priklauso nuo proceso apimties, integracijų ir sudėtingumo, todėl bendros kainos neskelbiame. Po nemokamo audito pateikiame konkretų pasiūlymą su apimtimi, terminais ir tikėtina grąža.",
  },
  {
    q: "Kiek laiko trunka diegimas?",
    a: "Dirbame iteracijomis: pirmieji veikiantys moduliai paprastai būna per 2–4 savaites. Tikslų grafiką aptariame projektavimo etape.",
  },
  {
    q: "Kas vyksta nemokamo audito metu?",
    a: "Per 60 minučių išsiaiškiname, kaip veikia Jūsų procesai, kurie jų automatizuojami greičiausiai ir kokio poveikio galima tikėtis. Auditas nemokamas ir be įsipareigojimų.",
  },
  {
    q: "Ar reikės keisti dabar naudojamas sistemas?",
    a: "Paprastai ne. Sprendimus projektuojame taip, kad jie jungtųsi prie Jūsų jau naudojamų įrankių, o reikalingas integracijas apibrėžiame kartu su Jūsų komanda.",
  },
  {
    q: "Kaip tvarkomi mūsų duomenys?",
    a: "Duomenų tvarkymo sąlygas aptariame ir įtvirtiname sutartyje prieš pradedant darbus. Kaip tvarkome šios svetainės lankytojų duomenis, rasite privatumo politikoje.",
    link: { href: "/privatumas", label: "Privatumo politika" },
  },
  {
    q: "Ar teikiate palaikymą po diegimo?",
    a: "Taip. Po diegimo teikiame techninę priežiūrą, stebime rezultatus ir optimizuojame sistemas augant Jūsų verslui.",
  },
];

export default function FaqSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className="bg-white py-24 md:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <div className="text-center mb-12">
          <p className="text-xs text-[#0071E3] font-semibold tracking-widest uppercase mb-4">
            DUK
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1D1D1F] tracking-tight text-balance">
            Dažniausiai užduodami klausimai
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group bg-[#FBFBFB] rounded-2xl border border-[#E5E5E7] open:bg-white transition-colors"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 text-[#1D1D1F] font-semibold [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-[#0071E3] rounded-2xl">
                {f.q}
                <ChevronDown
                  size={18}
                  className="flex-shrink-0 text-[#6E6E73] transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-6 pb-5 text-[#6E6E73] leading-relaxed">
                <p>{f.a}</p>
                {f.link && (
                  <Link href={f.link.href} className="inline-block mt-2 text-[#0071E3] font-medium hover:underline">
                    {f.link.label}
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
