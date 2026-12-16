import nodemailer from "nodemailer";

// Kontaktų formos gavėjas. Visi paslaptys ateina iš aplinkos kintamųjų (niekada ne iš kodo):
//   SMTP_HOST, SMTP_PORT (587), SMTP_USER, SMTP_PASS, SMTP_SECURE ("true" jei 465)
//   CONTACT_TO (numatyta info@es4b.lt), CONTACT_FROM (numatyta SMTP_USER)
// Jei SMTP nesukonfigūruotas, forma atsako 503, kad vartotojas nematytų netikro „išsiųsta“.

export const runtime = "nodejs";

const SERVICES = new Set([
  "", "Klientų aptarnavimo automatizavimas", "Pardavimų procesų automatizavimas",
  "Dokumentų apdorojimo automatizavimas", "E. komercijos automatizavimas",
  "Marketingo automatizavimas", "Duomenų analitika ir prognozavimas",
  "Vidinių procesų automatizavimas", "Individualus AI sprendimas",
  "Nemokamas proceso auditas", "Kita",
]);
const BUDGETS = new Set([
  "", "Iki €1 000", "€1 000 – €5 000", "€5 000 – €15 000",
  "€15 000 – €50 000", "Daugiau nei €50 000", "Aptarsime",
]);

// Paprastas dažnio ribojimas atmintyje (vienas procesas). Užtenka apsaugai nuo šlamšto.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t > WINDOW_MS)) hits.delete(k);
  return recent.length > MAX_PER_WINDOW;
}

const oneLine = (s: unknown, max: number) =>
  String(s ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, max);

function json(body: object, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  // Užklausa turi ateiti iš šios svetainės.
  // Už proxy (Cloudflare/Traefik) Host gali skirtis, todėl leidžiame ir X-Forwarded-Host bei patį domeną.
  const origin = request.headers.get("origin");
  if (origin) {
    const allowed = new Set(
      [request.headers.get("host"), request.headers.get("x-forwarded-host"), "maxy.lt", "www.maxy.lt"].filter(Boolean) as string[],
    );
    let originHost = "";
    try { originHost = new URL(origin).host; } catch { /* netinkamas Origin */ }
    if (!allowed.has(originHost)) return json({ error: "forbidden" }, 403);
  }

  const ip =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  if (limited(ip)) return json({ error: "rate_limited" }, 429);

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  // Masalas botams: paslėptas laukas turi likti tuščias. Apsimetame, kad pavyko.
  if (oneLine(data.website, 200)) return json({ ok: true }, 200);

  const name = oneLine(data.name, 120);
  const company = oneLine(data.company, 160);
  const email = oneLine(data.email, 160);
  const phone = oneLine(data.phone, 40);
  const service = oneLine(data.service, 120);
  const budget = oneLine(data.budget, 60);
  const message = String(data.message ?? "").trim().slice(0, 4000);

  const errors: Record<string, string> = {};
  if (name.length < 3) errors.name = "Vardas ir pavardė privalomi";
  if (!company) errors.company = "Įmonės pavadinimas privalomas";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Neteisingas el. paštas";
  if (message.length < 20) errors.message = "Žinutė per trumpa";
  if (data.consent !== true) errors.consent = "Sutikimas privalomas";
  if (!SERVICES.has(service)) errors.service = "Netinkama paslauga";
  if (!BUDGETS.has(budget)) errors.budget = "Netinkamas biudžetas";
  if (Object.keys(errors).length) return json({ error: "validation", fields: errors }, 400);

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE } = process.env;
  const to = process.env.CONTACT_TO || "info@es4b.lt";
  const from = process.env.CONTACT_FROM || SMTP_USER;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !from) {
    console.error("[contact] SMTP nesukonfigūruotas: užklausa NEišsiųsta");
    return json({ error: "not_configured" }, 503);
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT ?? 587),
    secure: SMTP_SECURE === "true",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const text = [
    `Vardas: ${name}`,
    `Įmonė: ${company}`,
    `El. paštas: ${email}`,
    `Telefonas: ${phone || "-"}`,
    `Paslauga: ${service || "-"}`,
    `Biudžetas: ${budget || "-"}`,
    "",
    message,
    "",
    "—",
    "Sutikimas duotas formoje. Išsiųsta iš maxy.lt kontaktų formos.",
  ].join("\n");

  try {
    await transporter.sendMail({
      from: `"maxy.lt forma" <${from}>`,
      to,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `Nauja užklausa iš maxy.lt: ${company}`,
      text,
    });
  } catch (e) {
    // Asmens duomenų į žurnalą nerašome.
    console.error("[contact] siuntimo klaida:", e instanceof Error ? e.message : "nežinoma");
    return json({ error: "send_failed" }, 502);
  }
  return json({ ok: true }, 200);
}
