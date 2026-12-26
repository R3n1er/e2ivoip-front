import type { MetadataRoute } from "next";

/**
 * Clé IndexNow. Publique par conception : le protocole exige qu'elle soit
 * lisible à `/<clé>.txt` (voir public/). Ce n'est pas un secret.
 */
export const INDEXNOW_KEY = "c9782674b51d22df81b28eb7c171e546";

export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

/**
 * Fenêtre de signalement. Plus large que la fréquence du cron : la date d'une
 * page est celle de sa modification, et la mise en production suit parfois de
 * quelques jours.
 */
const WINDOW_DAYS = 7;

/** URL du sitemap modifiées récemment. Une page sans date n'est pas signalée. */
export function recentUrls(
  entries: MetadataRoute.Sitemap,
  now: Date = new Date(),
): string[] {
  const seuil = now.getTime() - WINDOW_DAYS * 24 * 60 * 60 * 1000;
  return entries
    .filter(
      ({ lastModified }) =>
        lastModified !== undefined && new Date(lastModified).getTime() >= seuil,
    )
    .map(({ url }) => url);
}
