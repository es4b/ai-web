import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Privatumo politika",
  description:
    "Kaip UAB ES4B tvarko asmens duomenis, gautus per maxy.lt kontaktų formą: tikslai, saugojimo terminai ir Jūsų teisės.",
  alternates: { canonical: "https://maxy.lt/privatumas" },
};

const UPDATED = "2026-12-16";

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-bold text-[#1D1D1F] tracking-tight mt-10 mb-3">{children}</h2>;
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="text-[15px] text-[#3A3A3C] leading-relaxed mb-3">{children}</p>;
}
function LI({ children }: { children: React.ReactNode }) {
  return <li className="text-[15px] text-[#3A3A3C] leading-relaxed">{children}</li>;
}

export default function PrivatumasPage() {
  return (
    <>
      <PageHero className="pt-16 pb-14 md:pt-28 md:pb-16">
        <div className="max-w-3xl">
          <p className="text-xs text-[#6CB4FF] font-semibold tracking-widest uppercase mb-3">
            Teisinė informacija
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.08] mb-3">
            Privatumo politika
          </h1>
          <p className="text-[#AAAAAA]">Atnaujinta: {UPDATED}</p>
        </div>
      </PageHero>

      <article className="bg-white">
        <div className="max-w-3xl mx-auto px-5 md:px-8 pt-4 pb-20 md:pb-28">
          <H2>1. Kas tvarko Jūsų duomenis</H2>
          <P>
            Duomenų valdytojas yra UAB „ES4B&ldquo;, įmonės kodas 300892538, K. Petrausko g. 26-221,
            Kaunas, Lietuva. Susisiekti galite el. paštu{" "}
            <a className="text-[#0071E3]" href="mailto:info@es4b.lt">info@es4b.lt</a> arba telefonu{" "}
            <a className="text-[#0071E3]" href="tel:+37065500052">+370 655 00052</a>.
          </P>

          <H2>2. Kokius duomenis renkame</H2>
          <P>Kai pateikiate užklausą per kontaktų formą, gauname:</P>
          <ul className="list-disc pl-5 mb-3 space-y-1">
            <LI>vardą ir pavardę, įmonės pavadinimą, el. pašto adresą;</LI>
            <LI>telefono numerį, pasirinktą paslaugą ir biudžetą, jei juos nurodote;</LI>
            <LI>žinutės tekstą ir joje pateiktą informaciją.</LI>
          </ul>
          <P>
            Svetainės serveris dėl saugumo ir klaidų paieškos laikinai užfiksuoja techninius duomenis
            (pvz., IP adresą ir užklausos laiką). Jų nenaudojame asmenų sekimui.
          </P>

          <H2>3. Tikslai ir teisiniai pagrindai</H2>
          <ul className="list-disc pl-5 mb-3 space-y-1">
            <LI>
              Atsakyti į Jūsų užklausą ir parengti pasiūlymą: Jūsų prašymu atliekami veiksmai prieš
              sutarties sudarymą ir Jūsų sutikimas (BDAR 6 str. 1 d. a ir b p.).
            </LI>
            <LI>
              Svetainės saugumas ir šlamšto prevencija: mūsų teisėtas interesas (BDAR 6 str. 1 d. f p.).
            </LI>
          </ul>

          <H2>4. Kiek laiko saugome</H2>
          <P>
            Jei sutartis nesudaroma, užklausą ir susirašinėjimą saugome iki 12 mėnesių nuo paskutinio
            bendravimo. Jei sudaroma sutartis, duomenis saugome pagal sutarties sąlygas ir teisės aktų
            nustatytus terminus.
          </P>

          <H2>5. Kam perduodame duomenis</H2>
          <P>
            Duomenis gauna tik UAB „ES4B&ldquo; darbuotojai, kuriems jų reikia užklausai išnagrinėti. Naudojame
            paslaugų teikėjus, kurie tvarko duomenis mūsų vardu: el. pašto, svetainės talpinimo ir tinklo
            saugumo paslaugas (pvz., Cloudflare). Jei duomenys perduodami už Europos ekonominės erdvės
            ribų, taikome BDAR reikalaujamas apsaugos priemones, pavyzdžiui, standartines sutarčių sąlygas.
            Asmens duomenų neparduodame.
          </P>

          <H2>6. Slapukai</H2>
          <P>
            Svetainė gali nustatyti tik būtinus techninius slapukus (pvz., apsaugai nuo automatinių
            užklausų). Analitikos ar reklamos slapukų nenaudojame. Jei tai pasikeistų, atnaujinsime šią
            politiką ir paprašysime Jūsų sutikimo.
          </P>

          <H2>7. Jūsų teisės</H2>
          <P>Turite teisę:</P>
          <ul className="list-disc pl-5 mb-3 space-y-1">
            <LI>susipažinti su savo duomenimis ir gauti jų kopiją;</LI>
            <LI>reikalauti ištaisyti netikslius duomenis ar juos ištrinti;</LI>
            <LI>apriboti duomenų tvarkymą arba nesutikti, kad jie būtų tvarkomi teisėto intereso pagrindu;</LI>
            <LI>perkelti duomenis kitam valdytojui;</LI>
            <LI>bet kada atšaukti sutikimą (tai nepaveikia iki atšaukimo atlikto tvarkymo teisėtumo).</LI>
          </ul>
          <P>
            Prašymus siųskite adresu{" "}
            <a className="text-[#0071E3]" href="mailto:info@es4b.lt">info@es4b.lt</a>. Atsakysime per
            30 dienų. Jei manote, kad Jūsų teisės pažeistos, turite teisę pateikti skundą Valstybinei
            duomenų apsaugos inspekcijai (
            <a className="text-[#0071E3]" href="https://vdai.lrv.lt" target="_blank" rel="noreferrer">
              vdai.lrv.lt
            </a>
            ).
          </P>

          <H2>8. Pakeitimai</H2>
          <P>
            Politiką galime atnaujinti. Galiojanti versija visada skelbiama šiame puslapyje, o jos
            atnaujinimo data nurodyta viršuje.
          </P>
        </div>
      </article>
    </>
  );
}
