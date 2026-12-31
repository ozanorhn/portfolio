# ozan-orhan.com

Quellcode meines Portfolios: Startseite, Fallstudien, Blog und Glossar.
Angular 20 (Standalone, Signals, OnPush), SCSS, statisch vorgerendert.

## Aufbau

```
src/app/pages/      Seiten: home, projekte, projekt, blog, blog-artikel, glossar, glossar-begriff
src/app/ui/         Bausteine: Kopf, Fuß, Systembilder, Projektliste, Messwerte
src/app/data/       Inhalte der Fallstudien, Schwerpunkte und Technologien als TypeScript
src/app/core/       SEO und strukturierte Daten, Theme, Consent, Analytics
src/styles/         Designtokens und Schriften
content/glossar/    Glossar als Markdown
scripts/            Datenabruf, Markdown-Renderer, SEO-Dateien, Prerender, Deploy
strapi/             Inhaltstyp und Werkzeuge für das CMS (liegen dort, nicht in der Website)
```

Die Fallstudien stehen als Daten im Repo. Blogartikel kommen aus Strapi, das Glossar aus
Markdown-Dateien.

## Entwickeln

```bash
npm install
npm start
```

Der Server läuft unter `http://localhost:4200`. Blogartikel erscheinen lokal erst nach
`npm run blog`; das braucht den CMS-Zugang in einer `.env`.

## Bauen

| Befehl | Was er tut |
| --- | --- |
| `npm run blog` | holt die Artikel aus Strapi und rendert das Markdown |
| `npm run glossar` | rendert das Glossar aus `content/glossar/` |
| `npm run seo` | schreibt `sitemap.xml` und die `llms.txt`-Dateien |
| `npm run systembilder` | erzeugt die SVG-Systembilder nach `src/app/data/diagrams-systeme.ts` |
| `npm run build:prod` | Blog, Glossar und SEO-Dateien, dann `ng build` und Prerender jeder Route |

Das Markdown aus dem CMS setzt Angular ungefiltert ein, damit die Anker im
Inhaltsverzeichnis erhalten bleiben. Deshalb maskiert `scripts/markdown.mjs` rohes HTML
und lässt nur Links und Bilder mit sicherem Schema durch. Die Fälle dazu stehen in
`scripts/markdown.test.mjs`.

## Tests

```bash
npm test -- --watch=false --browsers=ChromeHeadless
npm run test:skripte
```

## Veröffentlichen

Ein Push baut nichts. Wird in Strapi ein Artikel veröffentlicht, löst ein Webhook den
Workflow `.github/workflows/strapi-blog-deploy.yml` aus: Daten holen, bauen, vorrendern,
per FTPS hochladen. Details in `docs/strapi-automatischer-deploy.md`.
