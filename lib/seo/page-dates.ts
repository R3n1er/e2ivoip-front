import dates from "./page-dates.json";

/**
 * Date de dernière modification de chaque page statique (AAAA-MM-JJ).
 *
 * Fichier généré depuis l'historique git : après avoir modifié une page,
 * lancer `npm run seo:dates`. Ne pas l'éditer à la main. Le calcul ne se fait
 * pas au build, car Vercel clone le dépôt sans l'historique complet.
 */
export const PAGE_DATES: Record<string, string | undefined> = dates;
