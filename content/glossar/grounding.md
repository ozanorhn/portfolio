---
{
  "status": "veroeffentlicht",
  "begriff": "Grounding",
  "h1": "Grounding: Definition, Funktionsweise und Steuerung für Websites",
  "thema": "ki_sichtbarkeit",
  "alternativeNamen": [
    "KI-Grounding",
    "Grounding mit Websuche",
    "Search Grounding",
    "Fundierung"
  ],
  "kurzdefinition": "Grounding ist das Verfahren, bei dem ein KI-System vor der Antwort aktuelle Informationen aus einer externen Quelle abruft, meist aus einem Suchindex, und seine Antwort darauf stützt. Die genutzten Seiten erscheinen häufig als Quellenangabe.",
  "seoTitel": "Grounding bei KI: Definition, Ablauf und Steuerung",
  "seoBeschreibung": "Was ist Grounding? Wie KI-Antworten auf Suchergebnisse gestützt werden, wie es sich vom Training unterscheidet und wie Websites es bei Google und Bing steuern.",
  "erstveroeffentlicht": "2026-12-31T12:00:00Z",
  "steckbriefAussagen": [
    "Grounding bedeutet, dass ein KI-System zur Laufzeit nach Informationen sucht und seine Antwort auf die gefundenen Quellen stützt.",
    "Grounding geschieht nach dem Training und unabhängig davon; eine Seite kann in Antworten zitiert werden, ohne je Trainingsmaterial gewesen zu sein.",
    "Nur Seiten, die indexiert sind und als Snippet angezeigt werden dürfen, können bei Google als Beleglink in KI-Antworten erscheinen.",
    "Google und Bing bieten getrennte Schalter für die Nutzung von Inhalten zum Training und zum Grounding.",
    "Grounding ist die technische Stelle, an der KI-Sichtbarkeit entsteht: Wer dort nicht abgerufen wird, kann nicht zitiert werden."
  ],
  "steckbriefFakten": [
    {
      "label": "Definition bei Google",
      "wert": "Nachschlagen relevanter, aktueller Informationen aus dem Suchindex beim Beantworten (Google Search Central)"
    },
    {
      "label": "Bing: getrennte Präferenzen",
      "wert": "AI Training und AI Grounding, wirksam ab 1. Februar 2027 (Bing Webmaster Blog, Oktober 2026)"
    },
    {
      "label": "Gemini API: Grounding mit Google Search",
      "wert": "1.500 fundierte Anfragen pro Tag als Standard im bezahlten Tarif (Google, Stand: Dezember 2026)"
    },
    {
      "label": "Google-Extended",
      "wert": "steuert Training und Grounding außerhalb der Suche, kein Rankingsignal (Google Search Central)"
    }
  ],
  "verwandteBegriffe": [
    "rag",
    "ki-sichtbarkeit",
    "ki-suche",
    "ki-crawler",
    "ai-overviews",
    "query-fan-out",
    "ki-halluzination",
    "geo-generative-engine-optimization"
  ],
  "verwandteArtikel": [
    "geo-b2b-leitfaden-ki-sichtbarkeit",
    "ki-sichtbarkeit-messen-metriken-ga4-prompt-tracking"
  ],
  "verwandteProjekte": [
    "grounding-page-generator",
    "ai-visibility-monitoring-platform"
  ],
  "quellen": [
    {
      "titel": "Google Search Central: Control how your content is used for generative AI",
      "url": "https://developers.google.com/search/docs/fundamentals/gen-ai-controls",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Google Search Central: Attribution and factuality in generative AI features",
      "url": "https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Google AI for Developers: Grounding with Google Search",
      "url": "https://ai.google.dev/gemini-api/docs/google-search",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Bing Webmaster Blog (2026): Your content, your choice: clearer preferences for training and grounding",
      "url": "https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Microsoft Advertising Blog (2026): GEO in 2026: what's changed, what still works",
      "url": "https://about.ads.microsoft.com/en/blog/post/december-2026/geo-in-2026-whats-changed-what-still-works",
      "abgerufen": "2026-12-31"
    }
  ],
  "faq": [
    {
      "frage": "Was bedeutet Grounding bei KI?",
      "antwort": "Grounding bedeutet, dass ein KI-System seine Antwort auf Informationen stützt, die es zum Zeitpunkt der Frage aus einer externen Quelle abruft. Bei Suchmaschinen ist das der Suchindex. Das Modell formuliert die Antwort aus den gefundenen Inhalten und nennt häufig die Seiten, auf die es sich stützt. So kann es auch Fragen zu Dingen beantworten, die nach seinem Training passiert sind."
    },
    {
      "frage": "Was ist der Unterschied zwischen Grounding und Training?",
      "antwort": "Training findet einmalig statt, bevor ein Modell veröffentlicht wird; dabei fließen Texte in die Gewichte des Modells ein. Grounding findet bei jeder einzelnen Anfrage statt: Das System sucht, liest und antwortet. Google hält fest, dass Grounding nach dem Training und unabhängig davon geschieht (Google Search Central). Eine Seite kann also für das Training gesperrt sein und trotzdem in Antworten zitiert werden, und umgekehrt."
    },
    {
      "frage": "Ist Grounding dasselbe wie RAG?",
      "antwort": "Grounding ist das Ziel, RAG ist die verbreitetste Technik dafür. Google nennt Grounding in seiner Dokumentation ausdrücklich auch Retrieval-Augmented Generation. Im Sprachgebrauch meint Grounding meist den Abruf aus einem Web-Suchindex durch einen Anbieter wie Google oder Bing, während RAG häufiger für Systeme mit eigener Wissensbasis verwendet wird."
    },
    {
      "frage": "Wie verhindere ich, dass meine Inhalte für Grounding genutzt werden?",
      "antwort": "Bei Google wirken die bekannten Vorschaukontrollen: nosnippet, data-nosnippet, max-snippet und noindex; dazu kommt eine eigene Einstellung für generative KI in der Search Console. Google-Extended in der robots.txt betrifft Training und Grounding außerhalb der Suche (Google Search Central). Bing bietet ab 1. Februar 2027 eine eigene Grounding-Präferenz, etwa per Meta-Tag (Bing Webmaster Blog, 2026). Wer Grounding sperrt, verzichtet auf Zitate in KI-Antworten."
    },
    {
      "frage": "Verhindert Grounding Halluzinationen?",
      "antwort": "Es senkt das Risiko, beseitigt es aber nicht. Eine fundierte Antwort stützt sich auf abgerufene Quellen statt nur auf das Gedächtnis des Modells. Das Modell kann eine Quelle trotzdem falsch zusammenfassen, zwei Quellen vermischen oder eine fehlerhafte Seite übernehmen. Die Quellenangabe macht Fehler leichter prüfbar, mehr nicht."
    }
  ]
}
---

## Beispiel aus der Praxis

Ozan Orhans [Grounding Page Generator](/projekte/grounding-page-generator/) setzt genau an dieser Stelle an. Der dreistufige Workflow erzeugt eine Grounding Page nach einem offenen Standard: Fakten zu einem Unternehmen werden recherchiert, von einem Menschen bestätigt und als HTML mit JSON-LD ausgeliefert. Die Seite ist dafür gebaut, von KI-Systemen beim Grounding gefunden und korrekt wiedergegeben zu werden.

Der mittlere Schritt ist der wichtige. Eine Seite, die als Faktenquelle für KI-Antworten dienen soll, darf keine ungeprüften Angaben enthalten, weil ein Fehler dort in vielen Antworten wieder auftaucht. Deshalb bestätigt ein Mensch die Fakten, bevor etwas veröffentlicht wird.

Ob eine solche Maßnahme wirkt, zeigt erst die Messung danach. Die [Monitoring-Plattform für KI-Sichtbarkeit](/projekte/ai-visibility-monitoring-platform/) führt dafür mehrere Datenquellen zusammen und prüft, ob sich umgesetzte Maßnahmen messbar ausgewirkt haben.

## Wie funktioniert Grounding?

Google beschreibt Grounding als das Nachschlagen relevanter, aktueller Informationen aus dem Suchindex beim Beantworten einer Frage und setzt es mit Retrieval-Augmented Generation gleich (Google Search Central). Für die Gemini API ist der Ablauf in fünf Schritten dokumentiert (Google, Grounding with Google Search):

1. Die Anwendung sendet die Frage mit aktiviertem Suchwerkzeug an das Modell.
2. Das Modell entscheidet, ob eine Suche die Antwort verbessert.
3. Es formuliert eine oder mehrere Suchanfragen und führt sie aus.
4. Es verarbeitet die Ergebnisse und formuliert die Antwort.
5. Die Antwort kommt mit Metadaten zurück: den Suchanfragen, den Quellen und Zuordnungen von Textstellen zu Quellen.

Schritt drei erklärt, warum eine Frage zu mehreren Suchen führt; dieses Auffächern heißt [Query Fan-out](/glossar/query-fan-out/). Schritt fünf ist die Grundlage der Quellenangaben in [AI Overviews](/glossar/ai-overviews/) und anderen Formen der [KI-Suche](/glossar/ki-suche/).

Abgerechnet wird bei neueren Gemini-Modellen je ausgeführter Suchanfrage, und im bezahlten Tarif gilt als Standard eine Grenze von 1.500 fundierten Anfragen pro Tag (Google, Stand: Dezember 2026).

## Was ist der Unterschied zwischen Grounding, Training und RAG?

| Merkmal | Training | Grounding | RAG mit eigener Wissensbasis |
| --- | --- | --- | --- |
| Zeitpunkt | Vor der Veröffentlichung des Modells | Bei jeder Anfrage | Bei jeder Anfrage |
| Quelle | Große Textsammlungen | Meist ein Web-Suchindex | Eigene Dokumente |
| Aktualität | Endet am Trainingsstichtag | So aktuell wie der Index | So aktuell wie der Import |
| Quellenangabe | Nicht möglich | Üblich | Möglich |
| Wer steuert | Modellanbieter | Suchanbieter und Website-Betreiber | Betreiber der Anwendung |

Für Website-Betreiber ist die erste Unterscheidung die wichtigste. Google schreibt, Grounding geschehe nach dem Training und unabhängig davon (Google Search Central). Wer [KI-Crawler](/glossar/ki-crawler/) für das Training aussperrt, hat damit über Grounding noch nichts entschieden.

Technisch ist Grounding eine Form von [RAG](/glossar/rag/). Der Unterschied liegt im Betreiber: Beim Grounding einer Suchmaschine kontrolliert niemand außer dem Anbieter, welche Seiten abgerufen werden.

## Wie steuern Websites, ob ihre Inhalte für Grounding genutzt werden?

Google und Bing trennen Training und Grounding inzwischen ausdrücklich und bieten dafür eigene Schalter.

| Anbieter | Steuerung | Wirkung |
| --- | --- | --- |
| Google | `nosnippet`, `data-nosnippet`, `max-snippet`, `noindex` | Begrenzen oder verhindern die Nutzung in der Suche einschließlich KI-Funktionen |
| Google | Einstellung für generative KI in der Search Console | Eigene Kontrolle für KI-Funktionen der Suche |
| Google | `Google-Extended` in der robots.txt | Training und Grounding außerhalb der Suche; kein Rankingsignal |
| Bing | Präferenz AI Training | Nutzung zum Training |
| Bing | Präferenz AI Grounding, z. B. `<meta name="Bingbot" content="ai-grounding:disallow">` | Nutzung für fundierte KI-Antworten |

Quellen: Google Search Central; Bing Webmaster Blog (Oktober 2026). Bei Google können nur Seiten als Beleglink erscheinen, die indexiert sind und als Snippet angezeigt werden dürfen (Google Search Central, Attribution and factuality).

Bing hat die Trennung am 30. Oktober 2026 angekündigt. Die Präferenzen greifen ab dem 1. Februar 2027; als Frist für die Umstellung nennt Bing den 1. März 2027. Die Grounding-Präferenz lässt sich auch als HTTP-Header setzen (Bing Webmaster Blog, 2026). Microsoft nennt für Grounding die drei Optionen Allow, DisallowExtended und Disallow (Microsoft Advertising Blog, Dezember 2026).

Die Entscheidung hat eine klare Kehrseite. Wer Grounding verbietet, schützt seine Inhalte vor der Wiedergabe in KI-Antworten und verzichtet zugleich auf Zitate und Erwähnungen dort.

## Was bedeutet Grounding für die KI-Sichtbarkeit?

[KI-Sichtbarkeit](/glossar/ki-sichtbarkeit/) entsteht an zwei Stellen: im Trainingswissen des Modells und beim Grounding. Beeinflussen lässt sich kurzfristig nur die zweite. Daraus folgen drei praktische Punkte.

**Erreichbarkeit zuerst.** Eine Seite, die nicht indexiert ist oder keine Snippets erlaubt, kommt als Quelle nicht infrage.

**Fakten als lesbarer Text.** Grounding arbeitet mit dem, was eine Suche findet und ein Modell in kurzer Zeit auswerten kann. Klare Aussagen mit Zahlen und Quellen sind dafür besser geeignet als Werbetext.

**Messen, was abgerufen wird.** Bing zeigt in den Webmaster Tools, für welche Grounding-Anfragen eine Website herangezogen wurde; Details stehen im Eintrag KI-Sichtbarkeit.

Grounding senkt das Risiko einer [KI-Halluzination](/glossar/ki-halluzination/), weil die Antwort auf Quellen beruht. Es schützt nicht davor, dass ein Modell eine Quelle falsch wiedergibt. Wie Unternehmen ihre Inhalte für Zitate in KI-Antworten aufbereiten, beschreibt der [GEO B2B Leitfaden](/blog/geo-b2b-leitfaden-ki-sichtbarkeit/).
