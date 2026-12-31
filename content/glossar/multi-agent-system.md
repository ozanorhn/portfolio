---
{
  "status": "veroeffentlicht",
  "begriff": "Multi-Agent-System",
  "h1": "Multi-Agent-System: Wie mehrere KI-Agenten zusammenarbeiten",
  "thema": "agenten_mcp",
  "alternativeNamen": [
    "Multi-Agent System",
    "Multiagentensystem",
    "MAS"
  ],
  "kurzdefinition": "Ein Multi-Agent-System ist eine KI-Anwendung, in der mehrere KI-Agenten mit getrennten Aufgaben zusammenarbeiten, meist gesteuert von einem Orchestrator, der Arbeit verteilt und die Ergebnisse zusammenführt.",
  "seoTitel": "Multi-Agent-System: KI-Agenten-Orchestrierung erklärt",
  "seoBeschreibung": "KI-Agenten-Orchestrierung einfach erklärt: Wie Orchestrator, Worker und Kritiker in einem Multi-Agent-System arbeiten und wann es sich lohnt.",
  "erstveroeffentlicht": "2026-12-10T21:00:00Z",
  "aktualisiert": "2026-12-23T14:00:00Z",
  "steckbriefAussagen": [
    "Ein Multi-Agent-System verteilt eine Aufgabe auf mehrere KI-Agenten, die jeweils eigene Anweisungen, Werkzeuge und ein eigenes Kontextfenster haben.",
    "Das verbreitetste Muster ist Orchestrator und Worker: Ein Agent zerlegt die Aufgabe, andere bearbeiten die Teile, der Orchestrator führt die Ergebnisse zusammen.",
    "Mehrere Agenten lohnen sich vor allem bei breiten Aufgaben, deren Teile sich unabhängig voneinander bearbeiten lassen.",
    "Multi-Agent-Systeme verbrauchen deutlich mehr Tokens als ein einzelner Agent; Anthropic nennt rund das 15-Fache eines Chats.",
    "Ein zusätzlicher Kritiker-Agent prüft Ergebnisse, ersetzt aber keine Freigabe durch einen Menschen vor folgenreichen Aktionen."
  ],
  "steckbriefFakten": [
    {
      "label": "Token-Verbrauch",
      "wert": "rund 15-mal so viele Tokens wie ein Chat (Anthropic, 2025)"
    },
    {
      "label": "Grundmuster",
      "wert": "Orchestrator-Worker, Evaluator-Optimizer (Anthropic, 2024)"
    }
  ],
  "verwandteBegriffe": [
    "ki-agent",
    "subagent",
    "tool-calling",
    "mcp-model-context-protocol",
    "kontextfenster",
    "human-in-the-loop",
    "token",
    "a2a-agent2agent"
  ],
  "verwandteArtikel": [
    "agentic-rag-mcp-architektur",
    "claude-code-subagents-explore-agent"
  ],
  "verwandteProjekte": [
    "seo-agent-multi-agent-system"
  ],
  "quellen": [
    {
      "titel": "Anthropic (2024): Building effective agents",
      "url": "https://www.anthropic.com/engineering/building-effective-agents",
      "abgerufen": "2026-12-10"
    },
    {
      "titel": "Anthropic (2025): How we built our multi-agent research system",
      "url": "https://www.anthropic.com/engineering/multi-agent-research-system",
      "abgerufen": "2026-12-10"
    },
    {
      "titel": "Claude Code Docs: Subagents",
      "url": "https://code.claude.com/docs/en/sub-agents",
      "abgerufen": "2026-12-10"
    }
  ],
  "faq": [
    {
      "frage": "Was ist ein Multi-Agent-System?",
      "antwort": "Ein Multi-Agent-System ist eine KI-Anwendung, in der mehrere KI-Agenten eine Aufgabe gemeinsam bearbeiten. Jeder Agent hat eine eigene Rolle mit eigenen Anweisungen und Werkzeugen. Meist verteilt ein Orchestrator die Arbeit und führt die Teilergebnisse am Ende zusammen."
    },
    {
      "frage": "Wann lohnt sich ein Multi-Agent-System?",
      "antwort": "Ein Multi-Agent-System lohnt sich, wenn sich eine Aufgabe in Teile zerlegen lässt, die unabhängig voneinander bearbeitet werden können, etwa eine breite Recherche über viele Quellen. Für kurze oder eng verzahnte Aufgaben ist ein einzelner Agent meist günstiger und leichter zu kontrollieren, weil jeder weitere Agent Tokens und Abstimmungsaufwand kostet."
    },
    {
      "frage": "Was ist der Unterschied zwischen einem KI-Agenten und einem Multi-Agent-System?",
      "antwort": "Ein KI-Agent ist ein einzelnes Sprachmodell, das in einer Schleife Werkzeuge aufruft, bis eine Aufgabe erledigt ist. Ein Multi-Agent-System kombiniert mehrere solcher Agenten mit getrennten Rollen. Der Vorteil sind getrennte Kontexte und parallele Arbeit, der Nachteil höhere Kosten und mehr Fehlerquellen bei der Übergabe."
    },
    {
      "frage": "Was ist ein Orchestrator in einem Multi-Agent-System?",
      "antwort": "Der Orchestrator ist der Agent, der eine Aufgabe zerlegt, die Teilaufgaben an andere Agenten vergibt und deren Ergebnisse zusammenführt. Anthropic beschreibt dieses Muster als Orchestrator-Worker. Der Orchestrator entscheidet dabei selbst, wie viele Teilaufgaben nötig sind, statt einem festen Ablauf zu folgen."
    },
    {
      "frage": "Was bedeutet KI-Agenten-Orchestrierung?",
      "antwort": "KI-Agenten-Orchestrierung bedeutet, dass eine steuernde Instanz mehrere KI-Agenten koordiniert: Sie zerlegt eine Aufgabe, verteilt die Teile, gibt jedem Agenten nur die nötigen Daten und Werkzeuge und führt die Ergebnisse zusammen. Diese Rolle übernimmt entweder ein eigener Orchestrator-Agent oder ein fester Ablauf im Code."
    }
  ]
}
---

## Beispiel aus der Praxis

Im [SEO-Agenten mit Multi-Agent-System](/projekte/seo-agent-multi-agent-system/) gibt es neben dem Hauptagenten einen Testlauf mit Rollenmodell. Ein Orchestrator teilt eine Analyse auf vier Fachrollen auf: Strategie, Onpage, Technik und KI-Sichtbarkeit. Jede Rolle bekommt nur die Daten und Werkzeuge, die sie braucht.

Danach prüft ein Kritiker-Agent die Ergebnisse auf Widersprüche und fehlende Belege, bevor der Orchestrator sie zusammenführt und priorisiert. Schreibende Aktionen führt keiner der Agenten selbst aus: Änderungen brauchen eine Freigabe durch einen Menschen ([Human-in-the-Loop](/glossar/human-in-the-loop/)).

## Wie funktioniert ein Multi-Agent-System?

Jeder Agent in einem Multi-Agent-System ist für sich ein [KI-Agent](/glossar/ki-agent/): ein Sprachmodell, das per [Tool Calling](/glossar/tool-calling/) Werkzeuge aufruft, bis seine Teilaufgabe erledigt ist. Neu ist die Ebene darüber, die festlegt, wer welche Aufgabe bekommt und wie die Ergebnisse zurückfließen.

Ein typischer Ablauf:

1. Der Orchestrator analysiert die Anfrage und zerlegt sie in Teilaufgaben.
2. Er startet für jede Teilaufgabe einen Worker-Agenten mit eigener Anweisung.
3. Die Worker arbeiten parallel, jeder in seinem eigenen [Kontextfenster](/glossar/kontextfenster/).
4. Sie liefern verdichtete Ergebnisse zurück, nicht ihren ganzen Arbeitsverlauf.
5. Der Orchestrator prüft, fasst zusammen oder vergibt weitere Aufgaben.

Anthropic beschreibt sein Recherchesystem genau so: Ein Lead-Agent plant die Recherche und startet Subagenten, die parallel suchen und ihre Funde verdichtet zurückgeben (Anthropic, 2025). In Claude Code heißen diese Worker [Subagents](/glossar/subagent/).

## Welche Muster gibt es?

| Muster | Ablauf | Geeignet für |
| --- | --- | --- |
| Orchestrator-Worker | Ein Agent verteilt Teilaufgaben dynamisch an andere | Aufgaben, deren Teile vorher nicht feststehen |
| Parallelisierung | Mehrere Agenten bearbeiten feste Teile gleichzeitig | Unabhängige Teilaufgaben, mehrere Prüfblickwinkel |
| Evaluator-Optimizer | Ein Agent erzeugt, ein zweiter bewertet und gibt Rückmeldung | Ergebnisse mit klaren Qualitätskriterien |

Diese Einteilung stammt aus Anthropics Leitfaden zu Agenten (Anthropic, 2024). Dort steht auch der wichtigste Rat: mit der einfachsten Lösung anfangen und Agenten erst hinzufügen, wenn ein einfacher Ablauf nachweislich nicht reicht.

## Wann lohnt sich ein Multi-Agent-System?

Mehrere Agenten bringen am meisten, wenn eine Aufgabe breit ist und sich in unabhängige Teile zerlegen lässt. Jeder Agent hat dann einen schlanken Kontext statt eines überfüllten, und die Teile laufen gleichzeitig.

Der Preis ist hoch. Anthropic berichtet, dass Agenten etwa 4-mal und Multi-Agent-Systeme etwa 15-mal so viele [Tokens](/glossar/token/) verbrauchen wie ein Chat (Anthropic, 2025). Für eng verzahnte Aufgaben, bei denen jeder Schritt auf dem vorigen aufbaut, etwa die meisten Programmieraufgaben, ist ein einzelner Agent deshalb oft die bessere Wahl.

## Welche Fehler passieren bei Multi-Agent-Systemen?

**Zu viele Agenten für eine kleine Aufgabe.** Jeder zusätzliche Agent kostet Tokens und Zeit. Wenn ein einzelner Agent mit guten Werkzeugen die Aufgabe schafft, ist ein Multi-Agent-System nur teurer.

**Unklare Übergaben.** Ein Worker kennt nur seine eigene Anweisung. Fehlen darin Ziel, Format oder Grenzen, liefert er etwas anderes als gebraucht. Die Anweisung an einen Worker ist deshalb so wichtig wie ein guter [System-Prompt](/glossar/system-prompt/).

**Ergebnisse ungeprüft übernehmen.** Ein Agent kann „erledigt“ melden, obwohl ein Werkzeug fehlgeschlagen ist. Ein Kritiker-Agent oder feste Prüfungen im Code fangen das ab; Aktionen mit Folgen brauchen trotzdem eine menschliche Freigabe.

**Zu breite Rechte.** Haben alle Agenten dieselben Werkzeuge, verliert man den Sicherheitsvorteil getrennter Rollen. Ein Agent, der nur recherchiert, braucht keine schreibenden Werkzeuge; das schützt auch vor den Folgen von [Prompt Injection](/glossar/prompt-injection/).
