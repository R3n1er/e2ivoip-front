import sitemap from "@/app/sitemap";
import { PAGE_DATES } from "@/lib/seo/page-dates";
import { SITE_URL } from "@/lib/site";

/**
 * `lastModified` doit dire la vérité : daté de l'heure de génération, il est
 * ignoré par Bing, et IndexNow ne saurait pas quoi signaler.
 */
describe("sitemap", () => {
  it("date les pages de leur dernière modification, pas de maintenant", async () => {
    const debut = Date.now();
    const entrees = await sitemap();
    for (const { lastModified } of entrees) {
      if (lastModified === undefined) continue;
      expect(new Date(lastModified).getTime()).toBeLessThan(debut);
    }
  });

  it("chaque page statique a une date connue", async () => {
    const chemins = (await sitemap())
      .map((e) => e.url.replace(SITE_URL, ""))
      .filter((c) => !c.startsWith("/blog/"));
    for (const c of chemins) {
      expect({ [c]: PAGE_DATES[c] }).toEqual({
        [c]: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
      });
    }
  });

  it("contient l'offre 3CX SMB mutualisée, sans URL qui redirige", async () => {
    const urls = (await sitemap()).map((e) => e.url);
    expect(urls).toContain(
      `${SITE_URL}/telephonie-entreprise/3cx-smb-mutualisee`,
    );
    expect(urls).not.toContain(`${SITE_URL}/juridique`);
  });
});
