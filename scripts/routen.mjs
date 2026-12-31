import { existsSync, readFileSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require_ = createRequire(import.meta.url);
export const ORIGIN = 'https://ozan-orhan.com';

/** Wie seiteUrl() in src/app/core/site.ts: Seiten-URLs immer mit Schrägstrich am Ende. */
export const seiteUrl = (pfad) => ORIGIN + (pfad.endsWith('/') ? pfad : `${pfad}/`);

/** works.ts einmal kompilieren und laden, damit Sitemap und llms.txt nie driften. */
export async function projekte() {
  return (await ladeTs('works')).WORKS;
}

/** Schwerpunkte und Arbeitsgrundsätze aus derselben Quelle wie die Startseite. */
export async function schwerpunkte() {
  return (await ladeTs('schwerpunkte')).SCHWERPUNKTE;
}

async function ladeTs(name) {
  const esbuild = require_('esbuild');
  // fileURLToPath statt .pathname: sonst bleibt das Leerzeichen im Ordnernamen als %20 stehen.
  const quelle = fileURLToPath(new URL(`../src/app/data/${name}.ts`, import.meta.url));
  const out = join(mkdtempSync(join(tmpdir(), `${name}-`)), `${name}.cjs`);
  await esbuild.build({
    entryPoints: [quelle],
    bundle: true,
    format: 'cjs',
    platform: 'node',
    outfile: out,
    logLevel: 'silent',
  });
  return require_(out);
}

/** Von scripts/blog-daten.mjs erzeugt; fehlt die Datei, gibt es noch keine Artikel. */
export function blogArtikel() {
  const datei = new URL('../public/blog/artikel.json', import.meta.url);
  return existsSync(datei) ? JSON.parse(readFileSync(datei, 'utf8')) : [];
}

/** Von scripts/glossar-daten.mjs erzeugt; fehlt die Datei, gibt es noch keine Begriffe. */
export function glossarBegriffe() {
  const datei = new URL('../public/glossar/begriffe.json', import.meta.url);
  return existsSync(datei) ? JSON.parse(readFileSync(datei, 'utf8')) : [];
}

export async function routen() {
  const { WORKS: w, standIso } = await ladeTs('works');
  const b = blogArtikel();
  const g = glossarBegriffe();
  // lastmod nur, wo ein echtes Änderungsdatum existiert; Build-Datum wäre ein falsches Signal.
  const tag = (iso) => iso?.slice(0, 10);
  const neuestes = (xs) => xs.map((x) => tag(x.geaendert)).filter(Boolean).sort().at(-1);
  const neuesteFallstudie = w.map(standIso).filter(Boolean).sort().at(-1);
  return [
    // Startseite und Übersicht zeigen die Fallstudien als Karten, ändern sich also mit der neuesten
    { pfad: '/', prio: '1.0', freq: 'monthly', lastmod: neuesteFallstudie },
    { pfad: '/projekte', prio: '0.9', freq: 'monthly', lastmod: neuesteFallstudie },
    ...w.map((p) => ({ pfad: `/projekte/${p.slug}`, prio: '0.8', freq: 'yearly', lastmod: standIso(p) })),
    { pfad: '/blog', prio: '0.8', freq: 'weekly', lastmod: neuestes(b) },
    ...b.map((a) => ({ pfad: `/blog/${a.slug}`, prio: '0.7', freq: 'monthly', lastmod: tag(a.geaendert) })),
    // Glossar erst, wenn es veröffentlichte Begriffe gibt
    ...(g.length ? [{ pfad: '/glossar', prio: '0.7', freq: 'weekly', lastmod: neuestes(g) }] : []),
    ...g.map((x) => ({ pfad: `/glossar/${x.slug}`, prio: '0.6', freq: 'monthly', lastmod: tag(x.geaendert) })),
    { pfad: '/facts', prio: '0.5', freq: 'yearly' },
    { pfad: '/impressum', prio: '0.2', freq: 'yearly' },
    { pfad: '/datenschutz', prio: '0.2', freq: 'yearly' },
  ];
}

/**
 * Zurückgezogene Seiten. Der FTPS-Upload löscht nichts und lädt keine .htaccess hoch; die alte
 * Datei bliebe sonst erreichbar und indexierbar. Der Build überschreibt sie mit einer Weiterleitung.
 * ponytail: HTML-Weiterleitung statt 301, upgrade to Regel in der Server-.htaccess when der Deploy sie mitführt.
 */
export const STILLGELEGT = [{ pfad: '/projekte/agentic-commerce-audit', nach: '/projekte' }];

export function weiterleitungsSeite(nach) {
  const url = seiteUrl(nach);
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Seite verschoben</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${url}">
<meta http-equiv="refresh" content="0; url=${url}">
</head>
<body><p>Diese Seite gibt es nicht mehr. Weiter zu <a href="${url}">${url}</a>.</p></body>
</html>
`;
}
