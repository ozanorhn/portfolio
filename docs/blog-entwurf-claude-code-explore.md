<!--
STRAPI-METADATEN
titel: Der Explore-Agent in Claude Code: Was er macht und wann er sich lohnt
slug: claude-code-explore-agent
seoTitel: Claude Code Explore-Agent: Funktion, Grenzen, Tipps
seoBeschreibung: Was der Explore-Subagent in Claude Code macht, wie er sich von Plan und general-purpose unterscheidet und wie du eigene Subagenten anlegst.
teaser: Explore durchsucht deine Codebasis in einem eigenen Kontextfenster und liefert nur das Ergebnis zurück. So nutzt du ihn gezielt.
kategorie (Vorschlag): KI-Entwicklung / Claude Code
Stand der Fakten: 10.12.2026
-->

# Der Explore-Agent in Claude Code: Was er macht und wann er sich lohnt

Der Explore-Agent ist ein eingebauter Subagent von Claude Code, der eine Codebasis durchsucht, ohne etwas zu verändern. Anthropic beschreibt ihn als schnellen Agenten, der auf das Suchen und Analysieren von Code ausgelegt ist; Schreib- und Bearbeitungswerkzeuge sind für ihn gesperrt (Claude-Code-Doku, Seite „Create custom subagents"). Er arbeitet in einem eigenen [Kontextfenster](/glossar/kontextfenster/) und gibt nur seine Zusammenfassung an die Hauptunterhaltung zurück. Die vielen Dateiinhalte und Suchtreffer, die er unterwegs liest, landen also nicht in deinem Hauptgespräch.

Dieser Artikel erklärt, wann Claude Code den Explore-Agenten einsetzt, wie er sich von den Agenten „Plan" und „general-purpose" unterscheidet, wie du eigene Subagenten anlegst und wo die Grenzen liegen.

## Was ist ein Subagent in Claude Code überhaupt?

Ein Subagent ist eine eigenständige Claude-Instanz mit eigenem Kontextfenster. Sie übernimmt eine Aufgabe, erledigt sie und liefert nur das Ergebnis zurück (Anthropic-Blog „How and when to use subagents in Claude Code"). Anthropic vergleicht Subagenten dort mit Browser-Tabs: ein Ort, an dem man einer Nebenfrage nachgehen kann, ohne den Hauptfaden zu verlieren.

Laut Doku bekommt jeder Subagent einen eigenen [System-Prompt](/glossar/system-prompt/), einen festgelegten Satz an Werkzeugen und erbt deine Berechtigungsregeln (Claude-Code-Doku, „Create custom subagents"). Technisch ist das klassisches [Tool Calling](/glossar/tool-calling/): Der Hauptagent ruft ein Werkzeug namens Agent auf, und dieses startet den Subagenten. Wer noch einmal nachlesen will, was einen [KI-Agenten](/glossar/ki-agent/) ausmacht, findet die Grundlagen im Glossar.

## Wann setzt Claude Code den Explore-Agenten ein?

Claude delegiert an Explore, wenn es eine Codebasis durchsuchen oder verstehen muss, ohne Änderungen vorzunehmen (Claude-Code-Doku, Abschnitt „Built-in subagents"). Das passiert automatisch. Claude entscheidet anhand deiner Anfrage, der Beschreibungen der verfügbaren Subagenten und des aktuellen Kontexts, ob es delegiert (ebd., Abschnitt „Understand automatic delegation").

Typische Auslöser sind Fragen wie „Wo wird die Authentifizierung behandelt?" oder „Welche Komponenten nutzen diesen Service?". Anthropic nennt als Signal für Subagenten allgemein, dass für den nötigen Kontext Dutzende Dateien gelesen werden müssten (Anthropic-Blog „How and when to use subagents in Claude Code").

Beim Aufruf gibt Claude eine Gründlichkeitsstufe mit: **quick** für gezielte Nachschlagen, **medium** für eine ausgewogene Suche und **very thorough** für eine umfassende Analyse (Claude-Code-Doku, Abschnitt „Built-in subagents"). Du kannst Claude in deinem Prompt also auch direkt sagen, wie gründlich gesucht werden soll.

In der Werkzeugbeschreibung, die Claude Code dem Modell selbst mitgibt, steht zusätzlich, dass Explore eher Ausschnitte als ganze Dateien liest und deshalb Code findet, ihn aber nicht prüft oder auditiert (aus der Tool-Beschreibung in der laufenden Claude-Code-Umgebung). <!-- PRÜFEN: Diese Formulierung stammt aus der Tool-Beschreibung im Client, nicht aus der öffentlichen Doku. Vor Veröffentlichung entscheiden, ob sie drinbleibt. -->

## Wie unterscheidet sich Explore von Plan und general-purpose?

Claude Code bringt mehrere eingebaute Subagenten mit. Die drei wichtigsten im Vergleich, alle Angaben aus der Claude-Code-Doku („Create custom subagents", Abschnitt „Built-in subagents"):

| | Explore | Plan | general-purpose |
|---|---|---|---|
| Zweck | Dateien finden, Code durchsuchen, Codebasis erkunden | Recherche für einen Plan im Plan-Modus | Komplexe, mehrstufige Aufgaben inklusive Änderungen |
| Werkzeuge | inklusive Bash und MCP-Tools, ohne Edit, Write und NotebookEdit | inklusive Bash und MCP-Tools, ohne Edit, Write und NotebookEdit | alle für Subagenten verfügbaren Werkzeuge |
| Modell | Modell der Hauptunterhaltung (Sonderregel bei Fable, siehe unten) | erbt das Modell der Hauptunterhaltung | standardmäßig das Modell der Hauptunterhaltung |
| CLAUDE.md und Git-Status beim Start | werden nicht geladen | werden nicht geladen | werden geladen |
| Später fortsetzbar | nicht verlässlich, kann ohne Agent-ID enden | nicht verlässlich, kann ohne Agent-ID enden | ja |

Der Plan-Agent kommt zum Einsatz, wenn du im Plan-Modus arbeitest und Claude deine Codebasis verstehen muss. Die Recherche läuft dann in einem separaten Kontextfenster, während die Hauptunterhaltung schreibgeschützt bleibt (ebd.). Den general-purpose-Agenten wählt Claude, wenn eine Aufgabe sowohl Erkundung als auch Änderungen erfordert.

Zur Modellwahl von Explore gibt es eine Besonderheit: Läuft die Hauptunterhaltung auf Fable, nutzt Explore mit einem Claude-Abo, einem Anthropic-Console-Konto oder einem LLM-Gateway über `ANTHROPIC_BASE_URL` das Opus-Modell. Auf Amazon Bedrock, Google Clouds Agent Platform, Microsoft Foundry, Claude Platform on AWS oder einem Claude Apps Gateway bleibt Explore auf Fable (Claude-Code-Doku, „Built-in subagents").

## Wie hat sich der Explore-Agent entwickelt?

Laut offiziellem Changelog kam Explore mit Version 2.0.17 dazu, damals mit dem Hinweis, dass er von Haiku angetrieben wird und die Codebasis effizient durchsucht, um Kontext zu sparen (CHANGELOG.md im Repository anthropics/claude-code). <!-- PRÜFEN: Ein GitHub-Issue (#10469) nennt 2.0.24 als Einführungsversion. Der Changelog selbst führt Explore unter 2.0.17. --> Der eigene Plan-Subagent folgte in Version 2.0.28 (ebd.).

Später änderte Anthropic die Modellwahl: Ab Version 2.1.222 erbt Explore laut Changelog das Modell der Hauptsitzung, begrenzt auf Opus, statt auf Haiku zu laufen (ebd.). Wer ältere Blogartikel liest, die „Explore läuft auf Haiku" schreiben, hat also einen veralteten Stand vor sich.

## Wie lege ich eigene Subagenten an?

Eigene Subagenten sind Markdown-Dateien mit YAML-Frontmatter. Über `/agents` kannst du sie interaktiv erstellen lassen; diesen Befehl führte der Changelog mit Version 1.0.60 ein (CHANGELOG.md). Alternativ schreibst du die Datei von Hand.

Wo die Datei liegt, bestimmt, für wen der Subagent gilt (Claude-Code-Doku, „Choose the subagent scope"):

- `.claude/agents/` im Projekt: nur für dieses Projekt, gut für das Team per Versionskontrolle
- `~/.claude/agents/`: für alle deine Projekte
- `--agents` als CLI-Flag: nur für die aktuelle Sitzung, als JSON übergeben
- Plugins und Managed Settings: über Plugins bzw. von Administratoren verteilt

Pflichtfelder sind nur `name` und `description`. Den Rest der Datei nach dem schließenden `---` liest Claude Code als System-Prompt des Subagenten (ebd., „Frontmatter reference"). Ein einfaches Beispiel für einen reinen Suchagenten:

```markdown
---
name: api-finder
description: Findet API-Endpunkte und deren Aufrufer in der Codebasis. Use proactively bei Fragen nach Endpunkten.
tools: Read, Grep, Glob
model: haiku
---

Du suchst API-Endpunkte und listest Dateipfade mit Zeilennummern auf.
Du änderst keine Dateien. Antworte knapp mit einer Liste.
```

Wichtige optionale Felder laut Doku:

- `tools` und `disallowedTools`: erlauben bzw. entziehen Werkzeuge. Ohne `tools` erbt der Subagent alle für Subagenten verfügbaren Werkzeuge.
- `model`: `sonnet`, `opus`, `haiku`, `fable`, eine vollständige Modell-ID oder `inherit`
- `permissionMode`, `maxTurns`, `effort`, `skills`, `memory`, `isolation`
- `omitClaudeMd`: startet den Subagenten ohne deine CLAUDE.md-Dateien, ab Version 2.1.271

Damit Claude einen Subagenten von sich aus nutzt, empfiehlt die Doku Formulierungen wie „use proactively" im Feld `description` (ebd., „Understand automatic delegation"). Wie ich meine eigene Claude-Code-Umgebung erweitert habe, beschreibe ich im Artikel zu [Claude-Code-Mods](/blog/claude-code-mods/).

## Welche Kontext- und Kostenvorteile bringt Explore?

Der Hauptvorteil ist Kontext. Laut Doku halten Subagenten Erkundung und Umsetzung aus der Hauptunterhaltung heraus. Wer eine Nebenaufgabe hat, die das Gespräch mit Suchtreffern, Logs oder Dateiinhalten fluten würde, gibt sie an einen Subagenten, der nur die Zusammenfassung zurückgibt (Claude-Code-Doku, „Create custom subagents"). Der Anthropic-Blog formuliert es ähnlich: Die Hauptunterhaltung bleibt sauber, und statt roher Inhalte kommen zusammengefasste Erkenntnisse an.

Explore und Plan starten zudem bewusst ohne deine CLAUDE.md-Dateien und ohne Git-Status-Snapshot, laut Doku „to keep research fast and inexpensive" (ebd., „Built-in subagents").

Bei den Kosten gilt aber: Subagenten sind nicht gratis. Jeder Subagent sendet eigene Anfragen, die auf dieselben Nutzungslimits angerechnet werden wie die Hauptunterhaltung (ebd.). Wer Kosten senken will, kann laut Doku einen eigenen Subagenten namens `Explore` im Nutzer- oder Projektordner anlegen. Er überschreibt den eingebauten und behält sein eigenes `model`-Feld, etwa `model: haiku` für günstigere Erkundung (ebd.). <!-- PRÜFEN: Konkrete Einsparungen in Tokens oder Euro sind in den Primärquellen nicht beziffert. Keine Zahlen ergänzen ohne eigene Messung. -->

## Wo liegen die Grenzen des Explore-Agenten?

- **Keine Projektregeln beim Start.** Weil Explore ohne CLAUDE.md startet, kennt er deine Konventionen zunächst nicht. Eine CLAUDE.md in einem Unterordner und passende pfadbezogene Regeln werden laut Doku aber geladen, sobald er mit Dateien dort arbeitet (Claude-Code-Doku, „What loads at startup").
- **Nicht verlässlich fortsetzbar.** Explore und Plan können enden, ohne Claude eine ID zum Fortsetzen zu geben. Für Arbeit, die du später weiterführen willst, empfiehlt die Doku general-purpose oder einen eigenen Subagenten (ebd., „Resume subagents").
- **Startzeit.** Ein Subagent, der kein Fork ist, beginnt frisch und braucht unter Umständen Zeit, um Kontext zu sammeln. Für schnelle, gezielte Änderungen oder viel Hin und Her rät die Doku zur Hauptunterhaltung (ebd., „Choose between subagents and main conversation").
- **Schreibschutz mit Lücke.** Explore hat zwar kein Edit und Write, aber Bash. Die Doku weist an anderer Stelle darauf hin, dass ein Subagent mit Bash Dateien trotzdem über die Shell verändern kann (ebd., „Restrict which tools a subagent can use"). Deine Berechtigungsregeln gelten dabei weiter.
- **Verschachtelung und Parallelität sind begrenzt.** Subagenten können standardmäßig bis zu drei Ebenen unter der Hauptunterhaltung eigene Subagenten starten. Standardmäßig laufen mindestens 20 Subagenten gleichzeitig (ebd.).

Wer Explore gar nicht nutzen will, kann ihn und Plan mit der Umgebungsvariable `CLAUDE_CODE_DISABLE_EXPLORE_PLAN_AGENTS=1` abschalten (ab Version 2.1.198) oder gezielt per Deny-Regel `Agent(Explore)` sperren (ebd.).

## Praktische Tipps für den Alltag

1. **Gründlichkeit mitgeben.** Schreib in deinen Prompt, ob eine schnelle Suche oder eine gründliche Analyse gefragt ist. Claude reicht diese Stufe an Explore weiter.
2. **Suche und Bewertung trennen.** Lass Explore finden, wo etwas liegt, und bewerte den Code danach in der Hauptunterhaltung oder mit einem eigenen Review-Agenten.
3. **Unabhängige Suchen parallel laufen lassen.** Anthropic empfiehlt parallele Subagenten, wenn Teilaufgaben nicht voneinander abhängen (Anthropic-Blog).
4. **Beschreibungen kurz halten.** Übersteigen die Beschreibungen deiner eigenen Subagenten zusammen 15.000 Tokens, zeigt Claude Code beim Start eine Warnung. Details gehören in den System-Prompt, der erst beim Start des Subagenten geladen wird (Claude-Code-Doku).
5. **Projekt-Subagenten einchecken.** Dateien in `.claude/agents/` lassen sich per Git mit dem Team teilen (ebd.).
6. **Kontextverbrauch prüfen.** Die Doku verweist auf eine Visualisierung des Kontextfensters, mit der du siehst, wie viel Platz ein Subagent spart.

## FAQ

### Kann der Explore-Agent Dateien ändern?

Edit, Write und NotebookEdit sind für Explore gesperrt (Claude-Code-Doku). Er hat aber Zugriff auf Bash, und über die Shell lassen sich grundsätzlich Dateien ändern. Deine Berechtigungsregeln gelten auch für Subagenten.

### Welches Modell nutzt der Explore-Agent?

Aktuell das Modell der Hauptunterhaltung. Läuft diese auf Fable, nutzt Explore je nach Zugang Opus oder bleibt auf Fable. Mit einem eigenen Subagenten namens `Explore` und `model: haiku` kannst du ein günstigeres Modell festlegen (Claude-Code-Doku). Frühere Versionen liefen auf Haiku (CHANGELOG.md, Version 2.0.17).

### Kann ich Explore selbst aufrufen?

Claude delegiert automatisch. Du kannst im Prompt aber ausdrücklich darum bitten, Explore für eine Suche zu verwenden, und die gewünschte Gründlichkeit nennen. <!-- PRÜFEN: Die Doku beschreibt explizite Aufrufe (z. B. per @-Erwähnung) allgemein für Subagenten. Vor Veröffentlichung testen, ob @-Erwähnung auch für den eingebauten Explore-Agenten funktioniert. -->

### Was ist der Unterschied zwischen Explore und Plan?

Beide sind schreibgeschützt in Bezug auf Edit und Write. Explore dient der allgemeinen Code-Suche, Plan sammelt im Plan-Modus Kontext für einen Umsetzungsplan (Claude-Code-Doku).

### Wo lege ich eigene Subagenten ab?

Für ein Projekt in `.claude/agents/`, für alle Projekte in `~/.claude/agents/`. Pflicht im Frontmatter sind nur `name` und `description` (Claude-Code-Doku).

---

**Quellen**

- Claude-Code-Doku, „Create custom subagents": https://code.claude.com/docs/en/sub-agents
- Claude Code CHANGELOG.md: https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md
- Anthropic-Blog, „How and when to use subagents in Claude Code": https://claude.com/blog/subagents-in-claude-code
