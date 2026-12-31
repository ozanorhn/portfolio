---
{
  "status": "veroeffentlicht",
  "begriff": "A2A (Agent2Agent-Protokoll)",
  "h1": "A2A (Agent2Agent-Protokoll): Definition und Unterschied zu MCP",
  "thema": "agenten_mcp",
  "alternativeNamen": [
    "Agent2Agent",
    "Agent-to-Agent-Protokoll",
    "A2A-Protokoll"
  ],
  "kurzdefinition": "A2A (Agent2Agent) ist ein offenes Protokoll, über das KI-Agenten verschiedener Hersteller einander finden, Aufgaben übergeben und Ergebnisse austauschen. Jeder Agent bleibt dabei ein eigenständiges System und legt sein Innenleben nicht offen.",
  "seoTitel": "A2A-Protokoll (Agent2Agent): Definition und MCP-Vergleich",
  "seoBeschreibung": "Was ist das A2A-Protokoll? Agent Card, Task und Artifact erklärt, der Unterschied zu MCP und der Stand von Version 1.0 bei der Agentic AI Foundation.",
  "erstveroeffentlicht": "2026-12-31T12:00:00Z",
  "steckbriefAussagen": [
    "A2A ist ein offenes Protokoll für die Zusammenarbeit zwischen eigenständigen KI-Agenten, auch über Hersteller- und Unternehmensgrenzen hinweg.",
    "Ein Agent beschreibt sich in einer Agent Card: einem JSON-Dokument mit Identität, Fähigkeiten, Adresse und Anmeldeverfahren.",
    "MCP verbindet einen Agenten mit Werkzeugen und Daten; A2A verbindet Agenten miteinander als gleichrangige Partner.",
    "Die erste stabile Version 1.0 erschien im März 2026; seit August 2026 liegt das Projekt bei der Agentic AI Foundation, zusammen mit MCP.",
    "Wer Agenten nur innerhalb eines eigenen Systems koordiniert, braucht A2A in der Regel nicht."
  ],
  "steckbriefFakten": [
    {
      "label": "Vorgestellt",
      "wert": "9. April 2025 von Google (Google Developers Blog)"
    },
    {
      "label": "Aktuelle Version",
      "wert": "1.0.0 (A2A-Spezifikation, Stand: Dezember 2026)"
    },
    {
      "label": "Technische Basis",
      "wert": "HTTP, SSE, JSON-RPC (Google Developers Blog, 2025)"
    },
    {
      "label": "Träger",
      "wert": "Agentic AI Foundation, seit 27. August 2026 (A2A-Blog)"
    }
  ],
  "verwandteBegriffe": [
    "mcp-model-context-protocol",
    "multi-agent-system",
    "ki-agent",
    "subagent",
    "agentic-commerce",
    "tool-calling",
    "agent-skills"
  ],
  "verwandteArtikel": [
    "mcp-2026-07-28-zustandslose-spezifikation",
    "agentic-rag-mcp-architektur"
  ],
  "verwandteProjekte": [
    "seo-agent-multi-agent-system",
    "mcp-plattform-self-hosted"
  ],
  "quellen": [
    {
      "titel": "A2A Protocol: Specification",
      "url": "https://a2a-protocol.org/latest/specification/",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "A2A Protocol: A2A and MCP",
      "url": "https://a2a-protocol.org/latest/topics/a2a-and-mcp/",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "A2A Protocol (2026): Announcing Version 1.0",
      "url": "https://a2a-protocol.org/latest/announcing-1.0/",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "A2A Protocol (2026): A New Chapter for A2A: Joining the Agentic AI Foundation",
      "url": "https://a2a-protocol.org/latest/blog/2026/08/27/a-new-chapter-for-a2a-joining-the-agentic-ai-foundation/",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Google Developers Blog (2025): Announcing the Agent2Agent Protocol (A2A)",
      "url": "https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/",
      "abgerufen": "2026-12-31"
    }
  ],
  "faq": [
    {
      "frage": "Was ist das A2A-Protokoll?",
      "antwort": "A2A steht für Agent2Agent und ist ein offenes Protokoll für die Kommunikation zwischen KI-Agenten. Ein Agent kann damit einen anderen Agenten finden, ihm eine Aufgabe übergeben, den Fortschritt verfolgen und das Ergebnis entgegennehmen. Die Agenten können von verschiedenen Herstellern stammen und in verschiedenen Unternehmen laufen."
    },
    {
      "frage": "Was ist der Unterschied zwischen A2A und MCP?",
      "antwort": "MCP verbindet einen Agenten mit Werkzeugen und Datenquellen, etwa einer Datenbank oder einer API. A2A verbindet Agenten untereinander. Die A2A-Dokumentation beschreibt MCP als Verbindung vom Agenten zum Werkzeug und A2A als Verbindung zwischen gleichrangigen Agenten. Beide lassen sich kombinieren: Ein Agent nimmt über A2A eine Aufgabe an und nutzt intern MCP, um sie zu erledigen."
    },
    {
      "frage": "Was ist eine Agent Card?",
      "antwort": "Eine Agent Card ist ein JSON-Dokument, mit dem sich ein A2A-Agent beschreibt. Sie enthält seine Identität, seine Fähigkeiten, die Adresse seines Endpunkts und die Angabe, wie sich ein Aufrufer anmelden muss. Andere Agenten lesen die Karte, um zu entscheiden, ob dieser Agent für eine Aufgabe infrage kommt. Seit Version 1.0 können Agent Cards signiert werden."
    },
    {
      "frage": "Brauche ich A2A für ein Multi-Agent-System?",
      "antwort": "Nur wenn die Agenten getrennte Systeme sind. Ein Orchestrator, der im selben Programm mehrere Subagenten startet, kommt ohne Protokoll aus. A2A wird interessant, wenn Agenten verschiedener Teams, Anbieter oder Unternehmen zusammenarbeiten sollen und keiner dem anderen Einblick in Prompts, Werkzeuge und Daten geben will."
    }
  ]
}
---

## Beispiel aus der Praxis

Im [SEO-Agenten](/projekte/seo-agent-multi-agent-system/) gab es einen Test mit mehreren Agenten: Ein Orchestrator verteilte eine Analyse auf Fachrollen, ein Kritiker prüfte das Ergebnis. Alle Rollen liefen im selben System, mit denselben Zugangsdaten und unter derselben Kontrolle. Für diese Arbeitsteilung braucht es kein A2A. Die Daten kamen über MCP-Werkzeuge.

A2A würde erst ins Spiel kommen, wenn eine der Rollen ein fremdes System wäre. Angenommen, die Analyse der Serverlogs läge bei einem Agenten des Hosting-Anbieters. Der eigene Agent dürfte dessen Werkzeuge und Daten nicht sehen, müsste ihm aber eine Aufgabe übergeben und auf das Ergebnis warten können. Genau diese Lage beschreibt das Protokoll.

Für die Praxis heißt das: Zuerst klären, ob die Agenten wirklich getrennte Systeme sind. In vielen Projekten sind es [Subagenten](/glossar/subagent/) im selben Prozess, und ein Funktionsaufruf genügt.

## Wie funktioniert das A2A-Protokoll?

Die Spezifikation unterscheidet zwei Rollen: den A2A-Client, der eine Aufgabe vergibt, und den A2A-Server, auch Remote Agent genannt, der sie ausführt (A2A-Spezifikation). Der Austausch läuft über bekannte Webtechnik: HTTP, Server-Sent Events und JSON-RPC (Google Developers Blog, 2025).

| Begriff | Bedeutung |
| --- | --- |
| Agent Card | JSON-Dokument, mit dem sich ein Agent beschreibt: Identität, Fähigkeiten, Endpunkt, Anmeldung |
| Message | Eine Nachricht mit Rolle (user oder agent), bestehend aus Teilen |
| Part | Ein Inhaltsteil einer Nachricht, etwa Text, eine Datei oder strukturierte Daten |
| Task | Die Arbeitseinheit mit eigenem Zustand und Lebenszyklus |
| Artifact | Das Ergebnis einer Aufgabe, zum Beispiel ein Dokument |
| Context | Klammer, die zusammengehörige Aufgaben und Nachrichten verbindet |

Ein typischer Ablauf: Der Client liest die Agent Card, sendet eine Nachricht, der Server legt einen Task an und meldet dessen Zustand zurück. Dauert die Arbeit länger, verfolgt der Client sie per Streaming oder lässt sich per Push-Benachrichtigung informieren. Am Ende stehen ein oder mehrere Artifacts.

Lange laufende Aufgaben waren von Anfang an ein Entwurfsziel (Google Developers Blog, 2025). Das unterscheidet A2A von einem einfachen API-Aufruf: Ein Task kann Rückfragen stellen, pausieren und Stunden später abgeschlossen werden.

## Was ist der Unterschied zwischen A2A und MCP?

| Merkmal | MCP | A2A |
| --- | --- | --- |
| Verbindet | Agent mit Werkzeugen und Daten | Agent mit Agent |
| Gegenüber | Ein Werkzeug mit festen Ein- und Ausgaben | Ein eigenständiger Agent mit eigenem Urteil |
| Sichtbarkeit | Der Agent sieht Werkzeugdefinitionen | Der Client sieht nur die Agent Card, nicht das Innenleben |
| Arbeitseinheit | Werkzeugaufruf | Task mit Lebenszyklus |
| Typische Frage | „Welche Bestellungen sind offen?“ | „Kläre mit dem Lieferanten den Liefertermin.“ |

Die A2A-Dokumentation veranschaulicht das mit einer Autowerkstatt: Der Mechaniker nutzt Werkzeuge wie Diagnosegerät und Hebebühne, das entspricht MCP. Mit dem Kunden und dem Teilelieferanten spricht er, das entspricht A2A (A2A, A2A and MCP). Das [Model Context Protocol](/glossar/mcp-model-context-protocol/) und A2A sind deshalb keine Konkurrenten. Ein A2A-Server nutzt intern oft MCP.

## Wie ist der Stand Ende 2026?

Google hat A2A am 9. April 2025 vorgestellt. Am 12. März 2026 erschien Version 1.0 als erste stabile Fassung. Sie brachte signierte Agent Cards und einige nicht abwärtskompatible Änderungen gegenüber Version 0.3 (A2A, Announcing Version 1.0).

Seit dem 27. August 2026 ist A2A ein Projekt der Agentic AI Foundation, in der auch MCP, goose und AGENTS.md liegen (A2A-Blog, 2026). Im Oktober 2026 kamen dort die [Agent Skills](/glossar/agent-skills/) hinzu.

Wie viele Agenten tatsächlich über A2A zusammenarbeiten, geht aus den hier verwendeten Quellen nicht hervor. Sie beschreiben den Standard und seine Träger, Nutzungszahlen aus dem Betrieb nennen sie nicht.

## Welche Fragen bleiben offen?

**Vertrauen.** Eine Agent Card ist eine Selbstauskunft. Signaturen belegen, wer sie ausgestellt hat, und nicht, ob der Agent hält, was er verspricht.

**Sicherheit.** Was ein fremder Agent zurückgibt, ist für den eigenen Agenten Eingabe von außen. Es gelten dieselben Regeln wie bei Webseiten und Dokumenten: Text darin kann Anweisungen enthalten, siehe [Prompt Injection](/glossar/prompt-injection/).

**Verantwortung.** Übergibt ein Agent eine Aufgabe an einen zweiten, der einen dritten beauftragt, muss nachvollziehbar bleiben, wer was veranlasst hat. Für die Aufzeichnung gibt es Konventionen in der [LLM-Observability](/glossar/llm-observability/).

**Bedarf.** Im [Agentic Commerce](/glossar/agentic-commerce/) sind Käufer- und Händleragent naturgemäß getrennte Systeme. In internen Automationen ist das selten der Fall.
