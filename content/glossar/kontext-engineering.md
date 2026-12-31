---
{
  "status": "veroeffentlicht",
  "begriff": "Kontext-Engineering",
  "h1": "Kontext-Engineering: Definition, Techniken und Abgrenzung",
  "thema": "agenten_mcp",
  "alternativeNamen": [
    "Context Engineering",
    "Kontextmanagement",
    "Context Management"
  ],
  "kurzdefinition": "Kontext-Engineering ist die gezielte Auswahl und Pflege dessen, was ein Sprachmodell bei jedem Schritt in seinem Kontextfenster sieht: Anweisungen, Werkzeuge, abgerufene Daten, Verlauf und Notizen.",
  "seoTitel": "Kontext-Engineering: Definition und Techniken",
  "seoBeschreibung": "Was ist Kontext-Engineering? Unterschied zum Prompt Engineering, die gängigen Techniken wie Kompaktierung, Notizen und Subagenten und typische Fehler.",
  "erstveroeffentlicht": "2026-12-31T12:00:00Z",
  "steckbriefAussagen": [
    "Kontext-Engineering entscheidet, welche Informationen ein Sprachmodell bei jedem Schritt im Kontextfenster hat und welche nicht.",
    "Prompt Engineering formuliert eine Anweisung; Kontext-Engineering verwaltet alles, was um diese Anweisung herum im Fenster steht, über viele Schritte hinweg.",
    "Für lange Aufgaben nennt Anthropic drei Techniken: den Verlauf zusammenfassen, Notizen außerhalb des Fensters führen und Teilaufgaben an Subagenten abgeben.",
    "Mehr Kontext macht ein Modell nicht verlässlicher; mit wachsender Token-Zahl sinkt die Fähigkeit, einzelne Informationen daraus korrekt abzurufen.",
    "Werkzeugdefinitionen und Werkzeugergebnisse sind in Agenten meist der größte und am leichtesten zu kürzende Teil des Kontexts."
  ],
  "steckbriefFakten": [
    {
      "label": "Definition",
      "wert": "Strategien, um die optimale Menge an Tokens während der Inferenz zusammenzustellen und zu pflegen (Anthropic, 2025)"
    },
    {
      "label": "Techniken für lange Aufgaben",
      "wert": "Kompaktierung, strukturierte Notizen, Subagenten (Anthropic, 2025)"
    },
    {
      "label": "Einordnung 2026",
      "wert": "Early Majority im InfoQ-Trendbericht (InfoQ, Oktober 2026)"
    }
  ],
  "verwandteBegriffe": [
    "kontextfenster",
    "system-prompt",
    "agent-skills",
    "subagent",
    "agenten-gedaechtnis",
    "prompt-caching",
    "agent-harness",
    "rag"
  ],
  "verwandteArtikel": [
    "claude-code-subagents-explore-agent",
    "agentic-rag-mcp-architektur"
  ],
  "verwandteProjekte": [
    "auftragsagent-ki-agent-erp-fehlaktionen",
    "seo-agent-multi-agent-system",
    "wissensbasis-rag-mcp"
  ],
  "quellen": [
    {
      "titel": "Anthropic Engineering (2025): Effective context engineering for AI agents",
      "url": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "LangChain (2026): New context engineering challenges in late 2026",
      "url": "https://www.langchain.com/blog/context-engineering-challenges-late-2026",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "InfoQ (2026): AI, ML and Data Engineering Trends Report 2026",
      "url": "https://www.infoq.com/articles/ai-ml-data-engineering-trends-2026",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Model Context Protocol: Client Best Practices",
      "url": "https://modelcontextprotocol.io/docs/2026-07-28/develop/clients/client-best-practices",
      "abgerufen": "2026-12-31"
    }
  ],
  "faq": [
    {
      "frage": "Was ist Kontext-Engineering?",
      "antwort": "Kontext-Engineering ist die Arbeit daran, was ein Sprachmodell zu jedem Zeitpunkt in seinem Kontextfenster sieht. Dazu gehören System-Prompt, Werkzeugbeschreibungen, abgerufene Dokumente, der bisherige Verlauf und Notizen. Ziel ist, dass genau die Informationen im Fenster stehen, die für den nächsten Schritt gebraucht werden, und möglichst wenig darüber hinaus."
    },
    {
      "frage": "Was ist der Unterschied zwischen Prompt Engineering und Kontext-Engineering?",
      "antwort": "Prompt Engineering befasst sich mit der Formulierung einer Anweisung. Kontext-Engineering befasst sich mit allem, was das Modell zusätzlich sieht, und damit, wie sich dieser Inhalt über viele Schritte verändert. Bei einem Agenten, der in einer Schleife arbeitet, wächst der Kontext mit jedem Werkzeugaufruf. Die Frage ist dann weniger, wie die Anweisung lautet, als was davon nach zwanzig Schritten noch im Fenster stehen soll."
    },
    {
      "frage": "Warum reicht ein großes Kontextfenster nicht aus?",
      "antwort": "Weil ein volles Fenster die Qualität senkt. Anthropic beschreibt, dass ein Modell mit wachsender Token-Zahl einzelne Informationen schlechter abruft, und spricht von einem begrenzten Aufmerksamkeitsbudget (Anthropic, 2025). Dazu kommen Kosten und Wartezeit, die mit jedem Token steigen. Ein großes Fenster verschiebt die Grenze, das Auswählen ersetzt es nicht."
    },
    {
      "frage": "Welche Techniken gehören zum Kontext-Engineering?",
      "antwort": "Gängig sind das Zusammenfassen langer Verläufe, das Auslagern großer Werkzeugergebnisse in Dateien, Notizen außerhalb des Fensters, Skills, die erst bei Bedarf geladen werden, eine Werkzeugsuche statt aller Werkzeugdefinitionen auf einmal und Subagenten mit eigenem Kontext. LangChain nennt diese Verfahren Ende 2026 Standardpraxis (LangChain, 2026)."
    }
  ]
}
---

## Beispiel aus der Praxis

Im [Auftragsagenten](/projekte/auftragsagent-ki-agent-erp-fehlaktionen/) bearbeitet ein lokales Modell Bestell-Mails mit neun Werkzeugen. Zwei Entscheidungen dort sind Kontext-Engineering, auch wenn sie nicht so heißen.

Erstens ist jede Mail ein eigener Fall. Vor jeder Mail wird die Datenbank zurückgesetzt, damit kein Fall den nächsten beeinflusst.

Zweitens steht die Entscheidung, ob eine Aktion erlaubt ist, gar nicht im Kontext. Die neun Schutzregeln sind Code und laufen nach dem Vorschlag des Modells. Was als Regel im Prompt stünde, müsste das Modell bei jedem Schritt richtig lesen und befolgen. Was als Code danach prüft, kostet keinen Platz im Fenster und greift jedes Mal.

Die [RAG-Wissensbasis](/projekte/wissensbasis-rag-mcp/) löst dieselbe Frage für Dokumente: Der Agent bekommt keine ganzen Handbücher, er ruft über ein Retrieval-Werkzeug die wenigen Abschnitte ab, die zur Frage passen.

## Was unterscheidet Kontext-Engineering von Prompt Engineering?

Anthropic definiert Kontext-Engineering als die Strategien, mit denen die optimale Menge an Tokens während der Inferenz zusammengestellt und gepflegt wird, einschließlich aller Informationen, die außerhalb des eigentlichen Prompts ins Fenster gelangen (Anthropic, 2025).

| Merkmal | Prompt Engineering | Kontext-Engineering |
| --- | --- | --- |
| Gegenstand | Wortlaut einer Anweisung | Gesamter Inhalt des Kontextfensters |
| Zeitpunkt | Einmal, vor dem Aufruf | Bei jedem Schritt neu |
| Typische Frage | Wie formuliere ich das? | Was muss das Modell jetzt wissen, was nicht? |
| Stellgrößen | Formulierung, Beispiele, Format | Abruf, Zusammenfassung, Werkzeugauswahl, Notizen, Aufteilung |

Der Begriff hat sich schnell verbreitet. Der Trendbericht von InfoQ ordnet Kontext-Engineering im Oktober 2026 bereits der frühen Mehrheit zu und beschreibt als Gegenstück die Verschmutzung des Kontexts durch Inhalte, die das Modell ablenken (InfoQ, 2026).

## Welche Techniken gibt es?

Für Aufgaben, die länger dauern als ein Fenster reicht, nennt Anthropic drei Verfahren (Anthropic, 2025):

**Kompaktierung.** Nähert sich der Verlauf der Grenze, wird er zusammengefasst und die Arbeit mit der Zusammenfassung fortgesetzt. Die Schwierigkeit liegt in der Auswahl: Was heute unwichtig aussieht, kann zehn Schritte später fehlen.

**Strukturierte Notizen.** Der Agent schreibt Zwischenstände in eine Datei außerhalb des Fensters und liest sie später wieder. Das ist die einfachste Form von [Agenten-Gedächtnis](/glossar/agenten-gedaechtnis/).

**Subagenten.** Eine Teilaufgabe läuft in einem eigenen Kontext, und nur das verdichtete Ergebnis kommt zurück. Der [Subagent](/glossar/subagent/) darf dabei viele Tokens verbrauchen, ohne den Hauptverlauf zu füllen.

LangChain zählt Ende 2026 weitere Verfahren zur Standardpraxis: große Werkzeugergebnisse auslagern, [Skills](/glossar/agent-skills/) erst bei Bedarf laden, Werkzeuge über eine Suche finden und eine Shell als Hauptwerkzeug nutzen (LangChain, 2026).

## Warum sind Werkzeuge der größte Hebel?

Jede Werkzeugdefinition steht mit Name, Beschreibung und Parametern im Kontext, bei jeder Anfrage. Ein Agent mit vielen [MCP](/glossar/mcp-model-context-protocol/)-Servern kann einen großen Teil seines Fensters verbrauchen, bevor die erste Frage gestellt ist.

Die MCP-Dokumentation beschreibt zwei Gegenmittel. Bei der schrittweisen Entdeckung sieht das Modell zunächst nur ein Suchwerkzeug und lädt Definitionen erst nach Bedarf. Beim programmatischen Aufruf, auch Code Mode genannt, schreibt das Modell Code, der mehrere Werkzeuge nacheinander aufruft, und nur das Endergebnis gelangt in den Kontext (MCP, Client Best Practices).

Beides hat eine Nebenwirkung auf die Kosten. Wer Werkzeugdefinitionen mitten im Gespräch ändert, verliert den [Prompt Cache](/glossar/prompt-caching/). Nachgeladene Werkzeuge gehören deshalb ans Ende.

## Welche Fehler sind typisch?

**Alles hineinlegen.** Ganze Dokumente, vollständige API-Antworten und lange Verläufe füllen das Fenster mit Text, den das Modell für den nächsten Schritt nicht braucht.

**Regeln in den Prompt schreiben, die Code prüfen könnte.** Eine Betragsgrenze oder eine Rechteprüfung ist als Funktion zuverlässiger als als Satz in der Anweisung.

**Zusammenfassen ohne Kontrolle.** Eine Kompaktierung kann genau das Detail streichen, an dem die Aufgabe hängt. Wichtige Zwischenstände gehören in eine Notiz, die nicht zusammengefasst wird.

**Altes Wissen als aktuell behandeln.** Gedächtnis und Notizen können veralten oder falsch sein.

LangChain beschreibt, wohin sich das Thema verschiebt: Agenten, die dauerhaft laufen und von sich aus tätig werden, brauchen Antworten auf die Frage, was sie sich merken, wie sie mit Arbeit im Hintergrund umgehen und wie viel von einer Webseite in den Kontext gehört (LangChain, 2026). Wie Subagenten in Claude Code den Hauptkontext entlasten, zeigt der Artikel [Claude Code Subagents](/blog/claude-code-subagents-explore-agent/).
