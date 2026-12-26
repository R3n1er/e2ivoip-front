import NextLink from "next/link";
import { ArrowRight } from "@/lib/icons";
import { TERRITORY_PHONES } from "@/lib/constants/phone-numbers";

/**
 * Liens vers les quatre pages territoriales, depuis les pages les plus vues.
 *
 * S'appuie sur TERRITORY_PHONES et non sur le registre des territoires :
 * l'accueil est un composant client, qui embarquerait sinon tout le registre.
 */
export function LiensTerritoires({ sujet }: { sujet: string }) {
  return (
    <section aria-labelledby="liens-territoires" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="liens-territoires"
          className="text-3xl md:text-4xl font-black tracking-[-0.04em] text-gray-dark mb-4"
        >
          Votre opérateur VoIP{" "}
          <span className="text-red-primary">dans les DOM</span>
        </h2>
        <p className="text-lg text-ui-muted mb-8 max-w-3xl">
          Numéros locaux, portabilité et calendrier de fermeture du cuivre :
          retrouvez les informations propres à votre territoire.
        </p>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TERRITORY_PHONES.map(
            ({ page, number }) =>
              page && (
                <li key={page.href}>
                  <NextLink
                    href={page.href}
                    className="group flex h-full flex-col rounded-xl border border-ui-border bg-ui-surface p-5 hover:border-red-primary transition-colors"
                  >
                    <span className="flex items-center gap-2 font-bold text-gray-dark group-hover:text-red-text">
                      {sujet} {page.lieu}
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                    <span className="mt-2 font-mono text-sm tabular-nums text-ui-muted">
                      {number}
                    </span>
                  </NextLink>
                </li>
              ),
          )}
        </ul>
      </div>
    </section>
  );
}
