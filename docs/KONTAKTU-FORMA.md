# Kontaktų forma: ką reikia padaryti diegiant

Iki šiol `maxy.lt` kontaktų forma **nieko nesiuntė**: ji tik imitavo „išsiųsta“, o užklausos dingdavo. Dabar forma siunčia tikrą laišką per SMTP. Be pašto nustatymų ji sąžiningai parodo klaidą (API atsako 503), todėl nieko netylom nepameta.

## 1. Dabartinė būklė (skubu)
Svetainė diegiama automatiškai iš GitHub `es4b/ai-web`, šakos `main`. Šios pakeitimai jau gyvi: `https://maxy.lt/privatumas` atsidaro, `POST /api/contact` atsako. Kadangi `SMTP_*` kintamųjų dar nėra, **forma gyvai rodo klaidą** („Žinutė nebuvo išsiųsta“ ir adresą info@es4b.lt). Užklausų neprarandame tyliai, bet pirkėjai turi rašyti rankomis. Reikia kuo greičiau nustatyti kintamuosius ten, kur svetainė veikia (žemiau).

## 2. Aplinkos kintamieji svetainės procese
| Kintamasis | Reikšmė | Privalomas |
|---|---|---|
| `SMTP_HOST` | pašto serveris | taip |
| `SMTP_PORT` | `587` (STARTTLS) arba `465` | ne, numatyta 587 |
| `SMTP_SECURE` | `true` tik jei 465 | ne |
| `SMTP_USER` | pašto dėžutės naudotojas | taip |
| `SMTP_PASS` | slaptažodis (slaptas) | taip |
| `CONTACT_FROM` | siuntėjas, pvz. `forma@maxy.lt` | ne, numatyta `SMTP_USER` |
| `CONTACT_TO` | gavėjas | ne, numatyta `info@es4b.lt` |

Slaptažodžio į git, pokalbį ar žurnalus nerašyti. Rekomenduoju atskirą siuntėjo dėžutę (pvz. `forma@maxy.lt`), kad laiškus galima būtų filtruoti.

## 3. Kad laiškai nepatektų į šlamštą
Siuntėjo domenui (kuriuo siunčiama) turi būti SPF ir DKIM (pageidautina DMARC). Jei siunčiama per `maxy.lt` domeną, patikrink DNS įrašus Cloudflare'e.

## 4. Diegimas
Kodas: `npm ci && npm run build && npm start` (Next.js 16, Node 20+). Kintamieji turi būti nustatyti **vykdymo metu**, ne tik build metu.

Svetainė už Cloudflare. API laiko dažnio riboją pagal `cf-connecting-ip` antraštę (jei jos nėra, `x-forwarded-for`), todėl turi būti perduodamos. Riba laikoma atmintyje (5 užklausos per 10 min. iš vieno IP), t. y. per procesą. Jei procesų keli, riba taikoma kiekvienam atskirai.

## 5. Kaip patikrinti po diegimo
```bash
curl -s -X POST https://maxy.lt/api/contact -H 'Content-Type: application/json' \
  -d '{"name":"Testas Testauskas","company":"Testo UAB","email":"test@example.com","message":"Tai testinė užklausa po diegimo.","consent":true,"website":""}'
```
- `{"ok":true}` (200): laiškas išsiųstas, patikrink `CONTACT_TO` dėžutę.
- `{"error":"not_configured"}` (503): trūksta `SMTP_*` kintamųjų.
- `{"error":"send_failed"}` (502): SMTP atmetė (neteisingas slaptažodis, uždarytas prievadas ar blokavimas). Priežastis matoma serverio žurnale (be asmens duomenų).
- Tada užpildyk formą ir pačiame puslapyje `https://maxy.lt/kontaktai`.

## 6. Kas dar pasikeitė šiame leidime
- Vidinių puslapių hero fonas suvienodintas su pagrindiniu (bendras komponentas `components/ui/PageHero.tsx`).
- Naujas puslapis `/privatumas` (privatumo politika). **Prieš skelbiant tegu perskaito teisininkas**: saugojimo terminas 12 mėn., atsakymas per 30 d., „analitikos slapukų nenaudojame“ (jei kada įdėsime analitiką, politiką reikės atnaujinti).
- Pašalintas nenaudojamas atsiliepimų komponentas, Klientų puslapio metaduomenyse nebelieka išgalvotų įmonių vardų.

## 7. Grįžimas atgal
Jei kas negerai, grąžink ankstesnę svetainės versiją. Forma tada vėl taps netikra (nieko nesiųs), todėl geriau pataisyti `SMTP_*`, nei grįžti.
