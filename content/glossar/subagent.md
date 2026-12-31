---
{
  "status": "veroeffentlicht",
  "begriff": "Subagent",
  "h1": "Subagent: Definition, Beispiele und der Explore-Agent in Claude Code",
  "thema": "agenten_mcp",
  "alternativeNamen": [
    "Sub-Agent",
    "Subagents",
    "Unteragent",
    "Explore-Agent"
  ],
  "kurzdefinition": "Ein Subagent ist ein spezialisierter KI-Agent, an den ein Hauptagent eine Teilaufgabe abgibt und der in einem eigenen Kontextfenster mit eigenen Werkzeugen und Rechten arbeitet; nur sein Ergebnis fließt in das Hauptgespräch zurück.",
  "seoTitel": "Subagent: Was Claude Code Subagents und Explore sind",
  "seoBeschreibung": "Was ist ein Subagent? Wie Subagents in Claude Code arbeiten, was der Explore-Agent macht und wann sich eigene Subagents lohnen.",
  "erstveroeffentlicht": "2026-12-10T21:00:00Z",
  "aktualisiert": "2026-12-10T21:00:00Z",
  "steckbriefAussagen": [
    "Ein Subagent bearbeitet eine Teilaufgabe in einem eigenen Kontextfenster und gibt nur das Ergebnis an den Hauptagenten zurück.",
    "Subagents sparen Kontext im Hauptgespräch, weil Suchergebnisse, Dateiinhalte und Zwischenschritte dort nicht landen.",
    "Jeder Subagent kann eigene Anweisungen, eigene Werkzeuge und ein eigenes Modell bekommen.",
    "Der Explore-Agent von Claude Code ist ein eingebauter Subagent, der Code nur lesend durchsucht.",
    "Subagents sind die Bausteine eines Multi-Agent-Systems nach dem Muster Orchestrator und Worker."
  ],
  "steckbriefFakten": [
    {
      "label": "Explore-Stufen",
      "wert": "quick, medium, very thorough (Claude Code Docs, Stand Dezember 2026)"
    },
    {
      "label": "Explore-Werkzeuge",
      "wert": "nur lesend, keine Edit- und Write-Werkzeuge (Claude Code Docs)"
    }
  ],
  "verwandteBegriffe": [
    "multi-agent-system",
    "ki-agent",
    "kontextfenster",
    "tool-calling",
    "system-prompt",
    "mcp-model-context-protocol",
    "kontext-engineering",
    "agent-skills"
  ],
  "verwandteArtikel": [
    "claude-code-mods"
  ],
  "verwandteProjekte": [
    "seo-agent-multi-agent-system"
  ],
  "quellen": [
    {
      "titel": "Claude Code Docs: Subagents",
      "url": "https://code.claude.com/docs/en/sub-agents",
      "abgerufen": "2026-12-10"
    },
    {
      "titel": "Claude Code Docs: Changelog",
      "url": "https://code.claude.com/docs/en/changelog",
      "abgerufen": "2026-12-10"
    },
    {
      "titel": "Anthropic (2025): How we built our multi-agent research system",
      "url": "https://www.anthropic.com/engineering/multi-agent-research-system",
      "abgerufen": "2026-12-10"
    }
  ],
  "faq": [
    {
      "frage": "Was ist ein Subagent?",
      "antwort": "Ein Subagent ist ein KI-Agent, an den ein Hauptagent eine abgegrenzte Teilaufgabe abgibt. Er arbeitet in einem eigenen Kontextfenster mit eigenen Anweisungen und Werkzeugen. Zurück ins Hauptgespräch kommt nur sein Ergebnis, nicht der ganze Arbeitsverlauf."
    },
    {
      "frage": "Was macht der Explore-Agent in Claude Code?",
      "antwort": "Der Explore-Agent ist ein eingebauter Subagent von Claude Code, der Dateien und Code nur lesend durchsucht. Claude setzt ihn ein, wenn für eine Antwort viele Dateien gesucht und gelesen werden müssen, und wählt dabei eine Gründlichkeitsstufe zwischen quick und very thorough. Ins Hauptgespräch kommt nur die Zusammenfassung der Funde."
    },
    {
      "frage": "Was ist der Unterschied zwischen Subagent und Multi-Agent-System?",
      "antwort": "Ein Subagent ist ein einzelner Baustein: ein Agent, der eine Teilaufgabe für einen Hauptagenten erledigt. Ein Multi-Agent-System ist die ganze Anwendung, in der mehrere Agenten zusammenarbeiten. Ein Hauptagent, der Subagents startet, ist also ein einfaches Multi-Agent-System nach dem Muster Orchestrator und Worker."
    },
    {
      "frage": "Wann lohnt sich ein eigener Subagent?",
      "antwort": "Ein eigener Subagent lohnt sich für wiederkehrende Aufgaben mit klarer Rolle, etwa Code-Review, Testläufe oder Recherche, und wenn die Zwischenergebnisse das Hauptgespräch überladen würden. Für einen einzelnen kurzen Schritt ist er unnötig, weil der Hauptagent dem Subagenten den Kontext erst erklären muss."
    }
  ]
}
---

## Beispiel aus der Praxis

Bei der Arbeit an dieser Website setzt Claude Code regelmäßig Subagents ein. Für die Keyword-Recherche lief zum Beispiel ein eigener Agent im Hintergrund, der Suchvolumen und Schwierigkeit abfragte und eine fertige Auswertung zurückgab, während die Hauptsitzung am Design weiterarbeitete. Ins Hauptgespräch kam nur der Bericht, nicht die Hunderte Zeilen Rohdaten.

Dasselbe Prinzip nutzt der Testlauf im [SEO-Agenten mit Multi-Agent-System](/projekte/seo-agent-multi-agent-system/): Fachrollen für Strategie, Onpage, Technik und KI-Sichtbarkeit arbeiten getrennt, ein Orchestrator führt ihre Ergebnisse zusammen.

## Wie funktioniert ein Subagent?

Ein Hauptagent erkennt eine Teilaufgabe, die sich abgeben lässt, und startet einen Subagenten mit einer eigenen Anweisung. Der Subagent arbeitet in einem frischen [Kontextfenster](/glossar/kontextfenster/): Er sieht nicht das bisherige Gespräch, sondern nur seine Aufgabe. Er ruft per [Tool Calling](/glossar/tool-calling/) seine Werkzeuge auf, bis die Teilaufgabe erledigt ist, und liefert eine Zusammenfassung zurück.

Das hat zwei Vorteile. Das Hauptgespräch bleibt schlank, weil Suchtreffer und Dateiinhalte im Kontext des Subagenten bleiben. Und Rechte lassen sich begrenzen, weil jeder Subagent nur die Werkzeuge bekommt, die seine Rolle braucht (Claude Code Docs, Subagents).

Anthropic nutzt dasselbe Prinzip in seinem Recherchesystem: Ein Lead-Agent startet Subagenten, die parallel suchen und ihre Funde verdichtet zurückgeben (Anthropic, 2025). Mehrere Subagents unter einem Hauptagenten bilden damit ein [Multi-Agent-System](/glossar/multi-agent-system/).

## Was ist der Explore-Agent in Claude Code?

Claude Code bringt eingebaute Subagents mit. Der bekannteste ist Explore, ein Agent für die Suche in Codebasen. Laut Dokumentation (Stand Dezember 2026) gilt für ihn:

- Er arbeitet nur lesend und hat keine Werkzeuge zum Bearbeiten oder Schreiben von Dateien.
- Er startet ohne die Projektanweisungen aus CLAUDE.md und ohne Git-Status, um schlank zu bleiben.
- Claude gibt ihm eine Gründlichkeitsstufe mit: quick, medium oder very thorough.
- Sein Modell folgt der Hauptsitzung.

Explore lohnt sich, wenn eine Frage viele Dateien betrifft und am Ende nur die Antwort zählt, etwa „Wo wird die Authentifizierung geprüft?“. Er findet Code, bewertet ihn aber nicht; für ein Review ist ein eigener Agent besser geeignet.

## Subagents, Forks und Agent Teams: Was ist der Unterschied?

| Variante | Kontext | Typischer Einsatz |
| --- | --- | --- |
| Subagent | Eigenes, frisches Kontextfenster | Abgegrenzte Teilaufgabe, nur das Ergebnis zählt |
| Fork | Erbt das bisherige Gespräch | Nebenaufgabe, die den bisherigen Stand braucht |
| Agent Team | Koordinierte Gruppe eigener Sitzungen | Größere Arbeit mit mehreren parallelen Strängen |

Die Begriffe stammen aus der Claude-Code-Dokumentation (Claude Code Docs, Subagents). Andere Werkzeuge nutzen ähnliche Konzepte unter anderen Namen.

## Wie legt man einen eigenen Subagent an?

In Claude Code ist ein eigener Subagent eine Markdown-Datei mit einem Kopfbereich für Name, Beschreibung, Werkzeuge und Modell; darunter steht die Anweisung, ähnlich einem [System-Prompt](/glossar/system-prompt/) (Claude Code Docs, Subagents). Die Beschreibung entscheidet, wann Claude den Subagenten von sich aus einsetzt; sie sollte deshalb genau sagen, wofür er da ist.

Die wichtigste Regel ist dieselbe wie bei [MCP](/glossar/mcp-model-context-protocol/)-Werkzeugen: so wenig Rechte wie möglich. Ein Review-Agent braucht keine Schreibrechte, ein Recherche-Agent keinen Zugriff auf die Shell.

## Welche Grenzen haben Subagents?

**Kontext muss erklärt werden.** Ein Subagent kennt das Gespräch nicht. Was er wissen muss, gehört in seine Anweisung; fehlt etwas, arbeitet er an der falschen Aufgabe.

**Ergebnisse sind Berichte, keine Beweise.** Ein Subagent fasst zusammen, was er gefunden hat. Wichtige Aussagen sollte der Hauptagent oder ein Mensch nachprüfen, bevor darauf gebaut wird.

**Mehr Agenten, mehr Tokens.** Jeder Subagent verbraucht eigene [Tokens](/glossar/token/). Für einen einzelnen kurzen Schritt ist es günstiger, ihn direkt im Hauptgespräch zu erledigen.
