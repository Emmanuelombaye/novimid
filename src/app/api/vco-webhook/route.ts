// app/api/vco-webhook/route.ts — VCO calls this when a Novimid product changes;
// we mark the cached catalog stale so the next visit re-reads it.
import { createHmac, timingSafeEqual } from "crypto";
import { revalidateTag } from "next/cache";
import { VCO_TAG } from "@/lib/vco";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const secret = process.env.VCO_WEBHOOK_SECRET;
  if (!secret) return new Response("webhook secret not configured", { status: 500 });

  const body = await req.text(); // raw bytes: the signature covers exactly these
  const timestamp = req.headers.get("x-webhook-timestamp") ?? "";
  const signature = req.headers.get("x-webhook-signature-v1") ?? "";
  const expected = createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
  const fresh = Math.abs(Date.now() / 1000 - Number(timestamp)) < 300;
  const valid =
    signature.length === expected.length &&
    timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  if (!fresh || !valid) return new Response("bad signature", { status: 401 });

  let payload: { event?: string; data?: { slug?: string; previous_slug?: string | null } };
  try {
    payload = JSON.parse(body);
  } catch {
    return new Response("bad body", { status: 400 });
  }
  const event = payload.event;
  const { slug, previous_slug } = payload.data ?? {};
  console.log("VCO webhook", event, slug, req.headers.get("x-webhook-id") ?? "");
  if (previous_slug && slug && previous_slug !== slug) {
    console.log(`VCO slug changed: add ['${previous_slug}', '${slug}'] to src/lib/redirects.ts`);
  }
  if (event?.startsWith("product.")) revalidateTag(VCO_TAG, "max");
  return Response.json({ ok: true });
}
