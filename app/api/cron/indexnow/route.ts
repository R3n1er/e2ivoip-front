import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import sitemap from "@/app/sitemap";
import { INDEXNOW_ENDPOINT, INDEXNOW_KEY, recentUrls } from "@/lib/seo/indexnow";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const sha256 = (valeur: string) => createHash("sha256").update(valeur).digest();

/** Vercel joint `Bearer <CRON_SECRET>`. Sans secret configuré, accès fermé. */
function autorise(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  const recu = request.headers.get("authorization");
  if (!secret || !recu) return false;
  return timingSafeEqual(sha256(recu), sha256(`Bearer ${secret}`));
}

/**
 * Signale chaque jour à IndexNow (Bing et partenaires) les pages modifiées.
 * Planifié dans vercel.json. Google n'utilise pas IndexNow.
 */
export async function GET(request: Request) {
  if (!autorise(request)) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const urlList =
    process.env.VERCEL_ENV === "production" ? recentUrls(await sitemap()) : [];
  if (urlList.length === 0) return NextResponse.json({ submitted: 0 });

  const reponse = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE_URL).host,
      key: INDEXNOW_KEY,
      urlList,
    }),
  });

  if (!reponse.ok) {
    console.error(`[indexnow] Refus : HTTP ${reponse.status}`);
    return NextResponse.json({ error: "Refus IndexNow" }, { status: 502 });
  }
  return NextResponse.json({ submitted: urlList.length });
}
