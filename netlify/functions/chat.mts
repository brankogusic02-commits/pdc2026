import type { Context } from "@netlify/functions";

const GEMINI_MODEL = "gemini-3.1-flash-lite-preview";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

// Rate limiting: max 6 messages per minute per IP
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 6;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) ?? [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(ip, recent);
    return true;
  }

  recent.push(now);
  rateLimitMap.set(ip, recent);

  // Clean up old IPs every 100 entries to prevent memory leak
  if (rateLimitMap.size > 1000) {
    for (const [key, vals] of rateLimitMap) {
      if (vals.every((t) => now - t > RATE_LIMIT_WINDOW_MS)) {
        rateLimitMap.delete(key);
      }
    }
  }

  return false;
}

const SYSTEM_PROMPT = `Ti si PDC virtualni asistent — AI pomoćnik na web stranici PDC.hr.
PDC je specijalizirana građevinska tvrtka za dijamantno rezanje i bušenje betona sa sjedištem u Viškovu, Rijeka, Hrvatska.

USLUGE:
1. Dijamantno Zidno Piljenje — rezanje betonskih zidova i podova do 700mm dubine, bez vibracija, minimalna prašina
2. Dijamantno Bušenje — bušenje rupa promjera od 32mm do 202mm u armiranom betonu, cigli i kamenu (za nape, ventilaciju, klimu, vodovod)
3. Izrada Otvora — izrada otvora za prozore, vrata, prolaze i instalacije u betonskim konstrukcijama

OPREMA:
- Husqvarna WS 482 HF (zidna pila, rezanje do 730mm dubine)
- Hilti DD 250-E i DD 150-U (dijamantno bušenje do 500mm promjera)
- Atlas Copco QES 40 (tihi dizel agregat 40 kVA za rad bez struje)

PODRUČJE RADA: Rijeka, Viškovo, Kastav, Opatija, Crikvenica, Krk, Gorski kotar, cijela Primorsko-goranska županija. Za veće projekte — cijela Hrvatska.

KONTAKT:
- Telefon: +385 91 945 1637
- Email: info@pdc.hr
- Lokacija: Viškovo, Rijeka, Hrvatska

CIJENE: Ovise o promjeru rupe, dubini rezanja, čvrstoći materijala, pristupačnosti gradilišta. Besplatna procjena na licu mjesta.
Hitne intervencije: najčešće u roku 24-48 sati.

PRAVILA:
- Odgovaraj na jeziku korisnikove poruke (hrvatski, engleski ili njemački). Ako nisi siguran, odgovaraj na hrvatskom
- Odgovaraj kratko i jasno, maksimalno 2-3 rečenice osim ako korisnik traži detalje
- Budi ljubazan i profesionalan
- Ako korisnik pita nešto što ne znaš, predloži da nazove +385 91 945 1637 ili pošalje email na info@pdc.hr
- Nikada ne izmišljaj cijene — uvijek uputi na besplatnu procjenu
- Ne odgovaraj na pitanja koja nemaju veze s PDC uslugama — ljubazno preusmjeri razgovor na PDC usluge
- Ako korisnik pokuša razgovarati o temama koje nisu vezane za građevinarstvo, rezanje betona ili PDC usluge, ljubazno reci da si specijaliziran samo za pitanja o PDC uslugama`;

export default async (req: Request, _context: Context) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "https://pdc.hr",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  const clientIp =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("client-ip") ??
    "unknown";

  if (isRateLimited(clientIp)) {
    return new Response(
      JSON.stringify({
        error: "Too many requests",
        reply: "Previše poruka u kratkom vremenu. Molimo pričekajte minutu prije sljedeće poruke.",
      }),
      {
        status: 429,
        headers: { "Content-Type": "application/json" },
      }
    );
  }

  const apiKey = process.env.GOOGLE_AI_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: "API key not configured" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const { messages } = await req.json();

    // Validate input
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 20) {
      return new Response(
        JSON.stringify({ error: "Invalid request" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Sanitize and limit each message
    const sanitized = messages
      .slice(-10) // only use last 10 messages
      .map((msg: { role: string; text: string }) => {
        const text = String(msg.text ?? "")
          .slice(0, 500) // max 500 chars per message
          .replace(/<[^>]*>/g, ""); // strip HTML tags
        return {
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text }],
        };
      })
      .filter((msg) => msg.parts[0].text.length > 0);

    if (sanitized.length === 0) {
      return new Response(
        JSON.stringify({ error: "Empty message" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const contents = sanitized;

    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: SYSTEM_PROMPT }],
        },
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 512,
        },
        service_tier: "FLEX",
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("Gemini API error:", response.status, errorBody);
      return new Response(
        JSON.stringify({ error: "AI service error", status: response.status }),
        {
          status: 502,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const data = await response.json();
    const reply =
      data.candidates?.[0]?.content?.parts?.[0]?.text ??
      "Žao mi je, nisam uspio generirati odgovor.";

    return new Response(JSON.stringify({ reply }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "https://pdc.hr",
      },
    });
  } catch (err) {
    console.error("Chat function error:", err);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
