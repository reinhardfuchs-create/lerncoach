// Lerncoach: Lernstand in der Cloud (Netlify Blobs)
// GET  /api/sync?kid=elsa&key=vokabeln  → {ts, data} oder null
// PUT  /api/sync?kid=elsa&key=vokabeln  Body {data}  → {ok, ts}
// Pro Kind und Bereich ein Eintrag; zusätzlich eine Tagessicherung (…@JJJJ-MM-TT).
import { getStore } from "@netlify/blobs";

const KIDS = ["elsa", "lorenz", "ray"];
const KEYS = ["vokabeln", "franzoesisch", "bests", "vtsum"];
// Lernseiten: page-<seiten-id> (Lernstand einer Lernseite, z. B. page-lorenz-englisch-sa-2027-01)
const PAGE = /^page-[a-z0-9-]{3,80}$/;
const H = { "content-type": "application/json", "cache-control": "no-store" };
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: H });

export default async (req) => {
  const u = new URL(req.url);
  const kid = u.searchParams.get("kid"), key = u.searchParams.get("key");
  if (!KIDS.includes(kid) || !(KEYS.includes(key) || PAGE.test(key || ""))) return json({ error: "unbekannt" }, 400);
  const store = getStore({ name: "lerncoach-sync", consistency: "strong" });
  const k = `${kid}/${key}`;
  if (req.method === "GET") {
    const v = await store.get(k, { type: "json" });
    return json(v ?? null);
  }
  if (req.method === "PUT" || req.method === "POST") {
    const t = await req.text();
    if (t.length > 3_000_000) return json({ error: "zu groß" }, 413);
    let body;
    try { body = JSON.parse(t); } catch { return json({ error: "kein JSON" }, 400); }
    if (!body || typeof body !== "object" || !("data" in body)) return json({ error: "data fehlt" }, 400);
    const ts = Date.now(), rec = { ts, data: body.data };
    await store.setJSON(k, rec);
    const day = new Date(ts).toISOString().slice(0, 10);
    try { await store.setJSON(`${k}@${day}`, rec); } catch {}
    return json({ ok: true, ts });
  }
  return json({ error: "Methode" }, 405);
};

export const config = { path: "/api/sync" };
