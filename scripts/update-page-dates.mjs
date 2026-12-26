#!/usr/bin/env node
/**
 * Régénère lib/seo/page-dates.json depuis l'historique git.
 * Un fichier modifié mais pas encore commité prend la date du jour.
 */
import { execFileSync } from "node:child_process";
import { globSync, readFileSync, writeFileSync } from "node:fs";

const REGISTRE = "lib/territoires/standard-telephonique.ts";
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
const aujourdhui = new Date().toLocaleDateString("sv-SE");

function dateDe(fichiers) {
  if (git("status", "--porcelain", "--", ...fichiers)) return aujourdhui;
  return git("log", "-1", "--format=%cs", "--", ...fichiers);
}

const dates = {};
for (const fichier of globSync("app/**/page.tsx").sort()) {
  const chemin = fichier.replace(/^app/, "").replace(/\/page\.tsx$/, "");
  if (/^\/(admin|offline)/.test(chemin) || chemin.includes("[")) continue;
  // L'accueil délègue tout son contenu à un composant.
  dates[chemin] = dateDe(
    chemin === "" ? [fichier, "components/home-page-content.tsx"] : [fichier],
  );
}

const modele = "app/standard-telephonique/[territoire]/page.tsx";
for (const [, slug] of readFileSync(REGISTRE, "utf8").matchAll(
  /^ {4}slug: "([^"]+)"/gm,
)) {
  // `:(literal)` : sans lui, git lit les crochets comme un motif.
  dates[`/standard-telephonique/${slug}`] = dateDe([
    `:(literal)${modele}`,
    REGISTRE,
  ]);
}

writeFileSync("lib/seo/page-dates.json", `${JSON.stringify(dates, null, 2)}\n`);
console.log(`${Object.keys(dates).length} pages datées.`);
