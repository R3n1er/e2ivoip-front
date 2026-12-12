import { expect, test } from "@playwright/test";

const links = [
  { title: /^Devis Trunk SIP/, intent: "trunk_sip", ctaId: "devis_trunk_sip" },
  { title: /^Étude de portabilité/, intent: "portabilite", ctaId: "etude_portabilite" },
];

for (const viewport of [{ width: 390, height: 844 }, { width: 1280, height: 900 }]) {
  test.describe(`Devis en ligne (${viewport.width}px)`, () => {
    test.use({ viewport });

    test("ouvre le formulaire commun et distingue les deux demandes", async ({ page, context }) => {
      // Interception locale : aucun envoi à Tally ni création de demande commerciale.
      await context.route("https://tally.so/r/2jPjW9?*", (route) =>
        route.fulfill({ contentType: "text/html", body: "<h1>Formulaire Tally de test</h1>" }),
      );
      await page.goto("/devis-en-ligne");
      for (const { title, intent, ctaId } of links) {
        const link = page.getByRole("link", { name: title });
        await expect(link).toBeVisible();
        const [popup] = await Promise.all([page.waitForEvent("popup"), link.click()]);
        await expect(popup.getByRole("heading", { name: "Formulaire Tally de test" })).toBeVisible();
        const url = new URL(popup.url());
        expect(url.origin + url.pathname).toBe("https://tally.so/r/2jPjW9");
        expect(Object.fromEntries(url.searchParams)).toEqual({
          intent,
          source_path: "/devis-en-ligne",
          cta_id: ctaId,
        });
        await popup.close();
        await expect(page).toHaveURL(/\/devis-en-ligne$/);
      }
      await expect(page.getByRole("link", { name: /^Trunk SIP pour agents IA/ }))
        .toHaveAttribute("href", "https://tally.so/r/ODVd1K");
    });
  });
}
