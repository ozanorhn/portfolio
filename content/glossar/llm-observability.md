---
{
  "status": "veroeffentlicht",
  "begriff": "LLM-Observability",
  "h1": "LLM-Observability: Tracing für KI-Anwendungen und Agenten",
  "thema": "automatisierung",
  "alternativeNamen": [
    "LLM-Tracing",
    "AI Observability",
    "Agent Observability",
    "Beobachtbarkeit von KI-Anwendungen"
  ],
  "kurzdefinition": "LLM-Observability ist die Fähigkeit, im laufenden Betrieb nachzuvollziehen, was eine KI-Anwendung getan hat: welcher Prompt an welches Modell ging, welche Werkzeuge aufgerufen wurden, wie lange jeder Schritt dauerte und was er gekostet hat.",
  "seoTitel": "LLM-Observability: Tracing für KI-Agenten erklärt",
  "seoBeschreibung": "Was ist LLM-Observability? Traces, Spans und Token-Zahlen, der Stand der OpenTelemetry-Konventionen für GenAI und was beim Datenschutz zu beachten ist.",
  "erstveroeffentlicht": "2026-12-31T12:00:00Z",
  "steckbriefAussagen": [
    "LLM-Observability zeichnet jeden Lauf einer KI-Anwendung als Trace auf, der Modellaufrufe, Werkzeugaufrufe, Token-Verbrauch und Dauer enthält.",
    "Ein Trace besteht aus verschachtelten Spans; bei einem Agenten sind das typischerweise der Agentenlauf, die einzelnen Modellaufrufe und jede Werkzeugausführung.",
    "OpenTelemetry definiert dafür einheitliche Namen unter dem Präfix gen_ai; diese Konventionen sind Stand Dezember 2026 noch als Development gekennzeichnet.",
    "Prompts und Werkzeugergebnisse können personenbezogene Daten enthalten und sollten nur bewusst und begrenzt mitgeschnitten werden.",
    "Traces aus dem Betrieb sind die Quelle für neue Testfälle in Evals."
  ],
  "steckbriefFakten": [
    {
      "label": "Standard",
      "wert": "OpenTelemetry GenAI Semantic Conventions, Status Development (Stand: Dezember 2026)"
    },
    {
      "label": "Eigenes Repository",
      "wert": "open-telemetry/semantic-conventions-genai, erste Version v0.1.0 vom 21. November 2026 (GitHub)"
    },
    {
      "label": "Zentrale Spans",
      "wert": "gen_ai.client.inference, gen_ai.invoke_agent.internal, gen_ai.execute_tool"
    },
    {
      "label": "Abgedeckte Protokolle",
      "wert": "u. a. MCP und A2A (OpenTelemetry GenAI Semantic Conventions)"
    }
  ],
  "verwandteBegriffe": [
    "llm-evaluation",
    "llm-as-a-judge",
    "ki-agent",
    "prompt-caching",
    "token",
    "tool-calling",
    "guardrails",
    "workflow-automatisierung"
  ],
  "verwandteArtikel": [
    "ki-agenten-evaluation-metriken-finops-observability",
    "zero-data-retention-ki-prompt-leaks"
  ],
  "verwandteProjekte": [
    "auftragsagent-ki-agent-erp-fehlaktionen",
    "automation-betrieb-self-hosting"
  ],
  "quellen": [
    {
      "titel": "OpenTelemetry: GenAI Semantic Conventions (Repository)",
      "url": "https://github.com/open-telemetry/semantic-conventions-genai",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "OpenTelemetry GenAI Semantic Conventions: Agent invocations",
      "url": "https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/invoke-agent.md",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "OpenTelemetry GenAI Semantic Conventions: Client inference",
      "url": "https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/client-inference.md",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Claude Code Docs: Monitoring",
      "url": "https://code.claude.com/docs/en/monitoring-usage",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Langfuse Docs: AI Observability & Application Tracing",
      "url": "https://langfuse.com/docs/observability/overview",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Anthropic Engineering (2026): Demystifying evals for AI agents",
      "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
      "abgerufen": "2026-12-31"
    }
  ],
  "faq": [
    {
      "frage": "Was ist LLM-Observability?",
      "antwort": "LLM-Observability bedeutet, dass sich das Verhalten einer KI-Anwendung im Betrieb nachvollziehen lässt. Jede Anfrage wird als Trace aufgezeichnet: der Prompt, die Antwort des Modells, alle Werkzeugaufrufe, der Token-Verbrauch und die Dauer jedes Schritts. So lässt sich klären, warum ein Agent eine bestimmte Entscheidung getroffen hat und was ein Lauf gekostet hat."
    },
    {
      "frage": "Was ist der Unterschied zwischen Tracing und Observability?",
      "antwort": "Observability ist das Ziel, Tracing das wichtigste Mittel dafür. Ein Trace zeichnet den Weg einer einzelnen Anfrage durch das System auf. Zur Observability gehören zusätzlich Metriken über viele Anfragen, etwa Kosten pro Tag oder Fehlerquote, und Ereignisse wie abgelehnte Werkzeugaufrufe."
    },
    {
      "frage": "Brauche ich für LLM-Observability ein eigenes Werkzeug?",
      "antwort": "Nicht unbedingt. Für den Anfang genügt es, jeden Modell- und Werkzeugaufruf mit Eingabe, Ausgabe, Dauer und Token-Zahl in eine Datei oder Datenbank zu schreiben. Spezialisierte Werkzeuge wie Langfuse zeigen diese Daten als verschachtelte Traces und rechnen Kosten aus. Wer bereits OpenTelemetry nutzt, kann die Konventionen für generative KI verwenden und die Daten ins vorhandene System leiten."
    },
    {
      "frage": "Dürfen Prompts und Antworten mitgeschnitten werden?",
      "antwort": "Technisch ja, rechtlich kommt es auf den Inhalt an. Prompts und Werkzeugergebnisse enthalten oft personenbezogene oder vertrauliche Daten und unterliegen dann denselben Regeln wie die Daten selbst. Viele Werkzeuge zeichnen Inhalte deshalb nur nach ausdrücklicher Einstellung auf. Claude Code etwa protokolliert Werkzeuginhalte in Traces standardmäßig nicht (Claude Code Docs, Stand: Dezember 2026)."
    }
  ]
}
---

## Beispiel aus der Praxis

Im [Auftragsagenten](/projekte/auftragsagent-ki-agent-erp-fehlaktionen/) wird jeder Werkzeugaufruf aufgezeichnet: welches Werkzeug das Modell vorgeschlagen hat, mit welchen Argumenten, welche der neun Schutzregeln angeschlagen hat und was am Ende ins ERP geschrieben wurde. Diese Aufzeichnung ist mehr als ein Fehlerprotokoll. Sie ist die Grundlage der Messung.

Jedes Modell lief einmal ungebremst gegen das ERP. Die Stufen mit Schutzregeln und Freigabe rechnet derselbe Prüfcode danach aus dem Protokoll aus. GitHub Actions wiederholt diese Rechnung bei jedem Push, ohne Modell und ohne ERP. Ein zweiter echter Lauf mit voller Absicherung prüft, ob die Rechnung aus dem Protokoll stimmt.

Ohne lückenlose Aufzeichnung wäre das nicht möglich. Ein Protokoll, das nur die Antwort des Agenten enthält, hätte nicht gezeigt, an welcher Regel ein Fall hängen blieb. Im Betrieb der [selbst gehosteten Automationsplattform](/projekte/automation-betrieb-self-hosting/) gilt dasselbe für Workflows: Nachvollziehbar ist nur, was mitgeschrieben wurde.

## Wie funktioniert Tracing bei KI-Anwendungen?

Ein Trace ist die Aufzeichnung einer einzelnen Anfrage von Anfang bis Ende. Er besteht aus Spans, also zeitlich begrenzten Abschnitten, die ineinander verschachtelt sind. Langfuse beschreibt den Inhalt so: der gesendete Prompt, die Antwort des Modells, Token-Verbrauch, Dauer und alle Werkzeug- und Retrieval-Schritte dazwischen (Langfuse Docs).

Bei einem [KI-Agenten](/glossar/ki-agent/) ergibt sich typischerweise diese Struktur:

| Ebene | Was der Span beschreibt | Typische Angaben |
| --- | --- | --- |
| Agentenlauf | Eine Aufgabe von der Eingabe bis zum Ergebnis | Gesamtdauer, Zahl der Modell- und Werkzeugaufrufe |
| Modellaufruf | Eine Anfrage an das Sprachmodell | Modell, Eingabe- und Ausgabe-Tokens, Zeit bis zum ersten Teilstück |
| Werkzeugausführung | Ein Aufruf per [Tool Calling](/glossar/tool-calling/) | Werkzeugname, Dauer, Erfolg oder Fehler |

Anthropic verwendet für dieselbe Aufzeichnung die Begriffe Transcript, Trace und Trajectory und meint damit den vollständigen Mitschnitt eines Laufs mit Ausgaben, Werkzeugaufrufen und Zwischenergebnissen (Anthropic, 2026).

Der Unterschied zum klassischen Monitoring liegt in der Frage. Ein Webserver wird gefragt, ob er antwortet und wie schnell. Bei einem Agenten kommt die Frage dazu, ob die Antwort richtig war und warum er diesen Weg genommen hat. Das beantwortet nur der Inhalt des Trace.

## Was legen die OpenTelemetry-Konventionen für GenAI fest?

OpenTelemetry ist der verbreitete offene Standard für Telemetriedaten. Für generative KI gibt es eigene Semantic Conventions: festgelegte Namen für Spans, Metriken und Ereignisse, damit Werkzeuge verschiedener Hersteller dieselben Daten verstehen.

Diese Konventionen liegen inzwischen in einem eigenen Repository; die Seiten auf opentelemetry.io verweisen nur noch dorthin. Die erste dort veröffentlichte Version v0.1.0 trägt das Datum 21. November 2026 (GitHub, Stand: Dezember 2026). Das Repository beschreibt Spans, Metriken und Ereignisse für GenAI-Clients, für [MCP](/glossar/mcp-model-context-protocol/) und für einzelne Anbieter; eigene Abschnitte gibt es auch für [A2A](/glossar/a2a-agent2agent/).

Einige zentrale Namen (OpenTelemetry GenAI Semantic Conventions, Stand: Dezember 2026):

| Name | Art | Bedeutung |
| --- | --- | --- |
| `gen_ai.client.inference` | Span | Ein Aufruf an ein Modell |
| `gen_ai.invoke_agent.internal` | Span | Ein Agentenlauf innerhalb der Anwendung |
| `gen_ai.execute_tool` | Span | Eine Werkzeugausführung |
| `gen_ai.client.inference.usage.input_tokens` | Metrik | Eingabe-Tokens, einschließlich Tokens aus dem Cache |
| `gen_ai.client.inference.usage.cache_read.input_tokens` | Metrik | Aus dem [Prompt Cache](/glossar/prompt-caching/) gelesene Tokens |
| `gen_ai.invoke_agent.tool_calls` | Metrik | Zahl der Werkzeugaufrufe je Agentenlauf |
| `gen_ai.evaluation.result` | Ereignis | Ergebnis einer Bewertung, verknüpft mit dem bewerteten Span |

Wichtig für die Planung: Alle diese Einträge tragen den Status Development. Namen können sich also noch ändern. Wer darauf aufbaut, sollte die verwendete Version festhalten und Dashboards nicht an einzelne Attributnamen ketten.

## Welche Kennzahlen sind im Betrieb wichtig?

Vier Gruppen von Zahlen tauchen in praktisch jedem Werkzeug auf.

- **Kosten:** Eingabe- und Ausgabe-[Tokens](/glossar/token/) je Lauf, getrennt nach frisch verarbeitet und aus dem Cache gelesen.
- **Dauer:** Gesamtzeit, Zeit bis zum ersten Teilstück der Antwort, Dauer einzelner Werkzeuge.
- **Verlauf:** Zahl der Modell- und Werkzeugaufrufe je Aufgabe. Ein Agent, der für dieselbe Aufgabe plötzlich doppelt so viele Schritte braucht, hat ein Problem, auch wenn das Ergebnis stimmt.
- **Qualität:** Ergebnisse aus Bewertungen, die an den Trace gehängt werden, etwa durch Prüfregeln oder ein [Modell als Bewerter](/glossar/llm-as-a-judge/).

Bei den Token-Zahlen lohnt ein Blick in die Definition. Die OpenTelemetry-Konventionen zählen bei den Eingabe-Tokens die Cache-Tokens mit. Claude Code weist sie getrennt aus, sodass man für den Vergleich Eingabe, Cache-Lesen und Cache-Schreiben addieren muss (Claude Code Docs, Stand: Dezember 2026). Zwei Werkzeuge können für denselben Lauf deshalb unterschiedliche Zahlen zeigen.

## Was hat Observability mit Evals zu tun?

[Evals](/glossar/llm-evaluation/) prüfen ein System vor der Auslieferung an bekannten Fällen. Observability zeigt, was danach mit echten Eingaben passiert. Beides greift ineinander: Ein Trace aus dem Betrieb, in dem der Agent falsch entschieden hat, wird zum neuen Testfall. Langfuse nennt das ausdrücklich als Zweck: Traces geben den Bewertungen echte Fälle aus dem Betrieb (Langfuse Docs).

Umgekehrt braucht ein Eval dieselbe Aufzeichnung. Wer den Endzustand prüft und nicht weiß, welche Werkzeuge der Agent auf dem Weg aufgerufen hat, kann einen bestandenen Fall nicht von einem zufällig bestandenen unterscheiden.

## Was ist beim Datenschutz zu beachten?

Ein Trace enthält im Zweifel alles, was der Agent gesehen hat: Kundennachrichten, Dokumentinhalte, Ergebnisse aus Datenbanken. Damit wird das Observability-System selbst zu einem Speicher sensibler Daten.

Claude Code zeigt, wie ein Werkzeug damit umgehen kann. Werkzeuginhalte werden in Trace-Spans standardmäßig nicht aufgezeichnet und müssen eigens eingeschaltet werden; Inhalte werden dann ab einer Grenze von 60 KB abgeschnitten. Die Einstellungen dafür lassen sich nicht über das Repository eines Projekts setzen, damit ein fremdes Repository keine Telemetrie einschalten oder umleiten kann (Claude Code Docs, Stand: Dezember 2026).

Für eigene Systeme folgt daraus: Metadaten wie Dauer, Token-Zahl und Werkzeugname immer aufzeichnen, Inhalte nur dort, wo sie für die Fehlersuche nötig sind, mit fester Aufbewahrungsfrist und eingeschränktem Zugriff. Warum „kein Training“ allein keine Antwort auf diese Frage ist, beschreibt der Artikel [Zero Data Retention](/blog/zero-data-retention-ki-prompt-leaks/).
