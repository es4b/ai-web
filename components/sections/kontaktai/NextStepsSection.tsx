const steps = [
  {
    num: "1",
    title: "Gauname Jūsų žinutę",
    desc: "Atsakome per 24 darbo valandas ir suderiname patogų laiką pokalbiui.",
  },
  {
    num: "2",
    title: "Nemokamas 60 min. auditas",
    desc: "Išsiaiškiname Jūsų procesus ir parodome, kur automatizavimas duotų daugiausiai naudos.",
  },
  {
    num: "3",
    title: "Konkretus pasiūlymas",
    desc: "Pateikiame sprendimo apimtį, terminus ir tikėtiną grąžą. Sprendžiate Jūs, be įsipareigojimų.",
  },
];

export default function NextStepsSection() {
  return (
    <section className="bg-[#FBFBFB] border-t border-[#E5E5E7] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-[#1D1D1F] tracking-tight text-center mb-10">
          Kas nutinka išsiuntus užklausą
        </h2>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {steps.map((s) => (
            <li key={s.num} className="bg-white rounded-2xl border border-[#E5E5E7] p-6">
              <span className="inline-flex w-8 h-8 items-center justify-center rounded-full bg-[#EBF4FF] text-[#0071E3] text-sm font-bold mb-4">
                {s.num}
              </span>
              <h3 className="text-[#1D1D1F] font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-[#6E6E73] leading-relaxed">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
