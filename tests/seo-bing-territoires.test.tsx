import fs from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";

import { LiensTerritoires } from "@/components/territoires/liens-territoires";
import { Footer } from "@/components/layout/footer";
import { buildTerritoryFaq } from "@/lib/faq-data";
import {
  getPublishedTerritories,
  standardTelephoneHref,
} from "@/lib/territoires/standard-telephonique";

/**
 * Visibilité des quatre territoires (audit Bing Webmaster du 2026-12-26).
 *
 * Les pages territoriales n'avaient qu'un lien entrant, depuis le hub, et
 * leurs titres ignoraient « VoIP » et « trunk SIP », les mots tapés sur Bing.
 */
const lire = (p: string) =>
  fs.readFileSync(path.join(process.cwd(), p), "utf8");

const SUFFIXE = " | E2I VoIP";
const territoires = getPublishedTerritories();
const lieu = (t: (typeof territoires)[number]) => `${t.preposition} ${t.label}`;

describe.each(territoires.map((t) => [t.slug, t] as const))(
  "territoire %s",
  (_slug, t) => {
    it("le titre porte le standard, le trunk SIP et le lieu, sans troncature", () => {
      expect(t.title).toMatch(/standard téléphonique/i);
      expect(t.title).toMatch(/trunk SIP/i);
      expect(t.title).toContain(lieu(t));
      expect((t.title + SUFFIXE).length).toBeLessThanOrEqual(60);
    });

    it("la description nomme l'opérateur VoIP, le lieu et l'indicatif", () => {
      expect(t.description).toMatch(/opérateur VoIP/i);
      expect(t.description).toContain(lieu(t));
      expect(t.description).toContain(t.indicatif);
      expect(t.description.length).toBeLessThanOrEqual(160);
    });

    it("la FAQ emploie la bonne préposition", () => {
      const texte = buildTerritoryFaq(t)
        .map((q) => `${q.question} ${q.answerText}`)
        .join(" ");
      expect(texte).not.toMatch(/\ben La Réunion/i);
      expect(texte).toContain(lieu(t));
    });

    it("le bloc de liens et le pied de page mènent à la page", () => {
      const { unmount } = render(<LiensTerritoires sujet="Trunk SIP" />);
      expect(
        screen.getByRole("link", { name: new RegExp(`Trunk SIP ${lieu(t)}`) }),
      ).toHaveAttribute("href", standardTelephoneHref(t.slug));
      unmount();

      const { container } = render(<Footer />);
      expect(
        container.querySelector(`a[href="${standardTelephoneHref(t.slug)}"]`),
      ).not.toBeNull();
    });
  },
);

describe("pages qui relaient les territoires", () => {
  it.each([
    "components/home-page-content.tsx",
    "app/telephonie-entreprise/trunk-sip-compteur/page.tsx",
    "app/telephonie-entreprise/trunk-sip-illimite/page.tsx",
    "app/telephonie-3cx/page.tsx",
  ])("%s affiche le bloc de liens", (fichier) => {
    expect(lire(fichier)).toMatch(/<LiensTerritoires\b/);
  });
});

describe("titres des pages Trunk SIP", () => {
  it.each(["trunk-sip-compteur", "trunk-sip-illimite"])(
    "%s tient sous 60 caractères et ne répète pas la marque",
    (page) => {
      const titre = lire(`app/telephonie-entreprise/${page}/page.tsx`).match(
        /pageMetadata\(\{\s*title:\s*"([^"]+)"/,
      )?.[1];
      expect(titre).toBeDefined();
      expect(titre).toMatch(/Trunk SIP/i);
      expect(titre).not.toContain("E2I VoIP");
      expect((titre + SUFFIXE).length).toBeLessThanOrEqual(60);
    },
  );
});

it("les données structurées du territoire n'écrivent pas « en » en dur", () => {
  expect(lire("app/standard-telephonique/[territoire]/page.tsx")).not.toContain(
    "d'entreprise en ${t.label}",
  );
});
