---
{
  "status": "veroeffentlicht",
  "begriff": "Agent-Harness",
  "h1": "Agent-Harness: Definition, Bestandteile und Beispiele",
  "thema": "agenten_mcp",
  "alternativeNamen": [
    "Harness",
    "Agent Scaffold",
    "Harness Engineering",
    "Agenten-Gerüst"
  ],
  "kurzdefinition": "Ein Agent-Harness ist die Software um ein Sprachmodell herum, die aus dem Modell einen arbeitsfähigen Agenten macht: Sie führt die Schleife, stellt Werkzeuge bereit, verwaltet den Kontext, setzt Berechtigungen durch und prüft Ergebnisse.",
  "seoTitel": "Agent-Harness: Definition, Bestandteile, Beispiele",
  "seoBeschreibung": "Was ist ein Agent-Harness? Die acht Bestandteile vom Kontext bis zur Berechtigung, der Unterschied zu Modell und Framework und ein Beispiel mit Messwerten.",
  "erstveroeffentlicht": "2026-12-31T12:00:00Z",
  "steckbriefAussagen": [
    "Ein Agent-Harness ist das System, das einem Sprachmodell erlaubt, als Agent zu handeln: Es verarbeitet Eingaben, steuert Werkzeugaufrufe und gibt Ergebnisse zurück.",
    "Das Modell schlägt vor, der Harness führt aus; Berechtigungen, Prüfregeln und Freigaben gehören deshalb in den Harness und nicht in den Prompt.",
    "Dasselbe Modell liefert in verschiedenen Harnesses unterschiedliche Ergebnisse, weshalb Agenten immer als Kombination aus Modell und Harness bewertet werden.",
    "Jeder Baustein eines Harness steht für eine Annahme darüber, was das Modell allein nicht kann; mit neuen Modellen können Bausteine überflüssig werden.",
    "Claude Code, das Claude Agent SDK und ein eigener LangGraph-Ablauf sind Beispiele für Harnesses."
  ],
  "steckbriefFakten": [
    {
      "label": "Definition",
      "wert": "System, das einem Modell erlaubt, als Agent zu handeln (Anthropic, 2026)"
    },
    {
      "label": "Funktionale Bestandteile",
      "wert": "acht, von Orchestrierung bis Laufzeit (Springer, Dezember 2026)"
    },
    {
      "label": "Einordnung 2026",
      "wert": "Harness Engineering als Innovators-Thema im InfoQ-Trendbericht (InfoQ, Oktober 2026)"
    }
  ],
  "verwandteBegriffe": [
    "ki-agent",
    "kontext-engineering",
    "guardrails",
    "human-in-the-loop",
    "tool-calling",
    "llm-evaluation",
    "agenten-gedaechtnis",
    "subagent"
  ],
  "verwandteArtikel": [
    "guardrails-ki-agenten-architektur-sprawl",
    "human-in-the-loop-ki-agenten"
  ],
  "verwandteProjekte": [
    "auftragsagent-ki-agent-erp-fehlaktionen",
    "mcp-plattform-self-hosted"
  ],
  "quellen": [
    {
      "titel": "Anthropic Engineering (2026): Demystifying evals for AI agents",
      "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Anthropic Engineering (2025): Effective harnesses for long-running agents",
      "url": "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Anthropic Engineering (2026): Harness design for long-running application development",
      "url": "https://www.anthropic.com/engineering/harness-design-long-running-apps",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Springer, Philosophy & Technology (2026): Towards Portable Specification of the Agent Harness",
      "url": "https://link.springer.com/article/10.1007/s13347-026-01248-5",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "InfoQ (2026): AI, ML and Data Engineering Trends Report 2026",
      "url": "https://www.infoq.com/articles/ai-ml-data-engineering-trends-2026",
      "abgerufen": "2026-12-31"
    }
  ],
  "faq": [
    {
      "frage": "Was ist ein Agent-Harness?",
      "antwort": "Ein Agent-Harness ist die Software, die ein Sprachmodell zu einem Agenten macht. Das Modell erzeugt nur Text, darunter Vorschläge für Werkzeugaufrufe. Der Harness führt diese Aufrufe aus, gibt die Ergebnisse zurück, verwaltet den Kontext über viele Schritte, setzt Berechtigungen durch und entscheidet, wann die Arbeit beendet ist."
    },
    {
      "frage": "Was ist der Unterschied zwischen Harness und Modell?",
      "antwort": "Das Modell ist der Teil, der Sprache versteht und den nächsten Schritt vorschlägt. Der Harness ist alles darum herum. Anthropic beschreibt, dass bei der Bewertung eines Agenten immer beide zusammen gemessen werden (Anthropic, 2026). Ein Vergleich zweier Modelle ist deshalb nur aussagekräftig, wenn beide im selben Harness laufen."
    },
    {
      "frage": "Ist ein Agent-Framework dasselbe wie ein Harness?",
      "antwort": "Nicht ganz. Ein Framework wie LangGraph liefert Bausteine, aus denen sich ein Harness bauen lässt. Der Harness ist das fertige System mit konkreten Werkzeugen, Regeln, Berechtigungen und Abläufen. Manche Produkte wie Claude Code sind ein fertiger Harness, den man konfiguriert und erweitert."
    },
    {
      "frage": "Was ist Harness Engineering?",
      "antwort": "Harness Engineering bezeichnet die Arbeit an der Umgebung eines Agenten statt am Modell oder am einzelnen Prompt. Dazu gehören Werkzeugauswahl, Kontextverwaltung, Prüfschritte, Berechtigungen und die Aufteilung auf mehrere Agenten. Der InfoQ-Trendbericht führt das Thema im Oktober 2026 als neue Entwicklung bei den Innovatoren (InfoQ, 2026)."
    }
  ]
}
---

## Beispiel aus der Praxis

Der [Auftragsagent](/projekte/auftragsagent-ki-agent-erp-fehlaktionen/) ist ein kleiner, vollständig offengelegter Harness. Der Ablauf ist ein LangGraph mit vier Knoten: Modell, Prüfung, Freigabe, Ausführung. Das Modell schlägt einen Werkzeugaufruf vor. Vor jedem Schreibzugriff laufen neun Regeln aus Code, neue Kunden, Stornos und Aufträge über 2.500 Euro warten auf einen Menschen, und erst der letzte Knoten schreibt ins ERP. Das Modell selbst schreibt nie.

Wie viel der Harness ausmacht, lässt sich an den Zahlen ablesen. Drei lokale Modelle buchen ohne Schutz 17 bis 44 von 200 Bestell-Mails falsch. Mit den Schutzregeln bleiben 9 bis 16, mit zusätzlicher Freigabe 5 bis 12. Beim schwächsten Modell sinkt die Zahl von 44 auf 12, ohne dass am Modell oder am Prompt etwas geändert wurde.

Die Messung zeigt auch die Kosten: Die Regeln halten 11 von 140 ausführbaren Mails unnötig an. Ein Harness macht einen Agenten sicherer und langsamer zugleich, und beides gehört in die Bewertung.

## Woraus besteht ein Agent-Harness?

Anthropic definiert den Agent-Harness, auch Scaffold genannt, als das System, das einem Modell erlaubt, als Agent zu handeln: Es verarbeitet Eingaben, orchestriert Werkzeugaufrufe und gibt Ergebnisse zurück (Anthropic, 2026).

Eine Ende 2026 erschienene Arbeit zerlegt das in acht funktionale Bestandteile (Springer, 2026):

| Bestandteil | Aufgabe |
| --- | --- |
| Orchestrierung und Planung | Die Schleife führen, Aufgaben zerlegen, Agenten koordinieren |
| Kontext und Gedächtnis | Bestimmen, was das Modell sieht und was über Sitzungen erhalten bleibt |
| Werkzeug- und Aktionsschnittstellen | Werkzeuge bereitstellen und Aufrufe ausführen |
| Betriebswissen | Anweisungen, Regeln und Skills für die Aufgabe |
| Sandboxing | Die Umgebung begrenzen, in der Code und Befehle laufen |
| Berechtigungsmodell | Festlegen, was ohne Rückfrage erlaubt ist |
| Verifikation, Evaluation und Observability | Ergebnisse prüfen, messen und aufzeichnen |
| Laufzeit und Lebenszyklus | Sitzungen starten, unterbrechen, fortsetzen |

Viele Glossarbegriffe sind Teile davon: [Kontext-Engineering](/glossar/kontext-engineering/) und [Agenten-Gedächtnis](/glossar/agenten-gedaechtnis/) gehören zur zweiten Zeile, [Tool Calling](/glossar/tool-calling/) zur dritten, [Agent Skills](/glossar/agent-skills/) zur vierten, [Human-in-the-Loop](/glossar/human-in-the-loop/) zur sechsten, [Evals](/glossar/llm-evaluation/) und [Observability](/glossar/llm-observability/) zur siebten.

## Warum ist der Harness so wichtig wie das Modell?

Ein Modell ohne Harness kann nichts tun. Es kann keinen Befehl ausführen, keine Datei lesen und sich nach dem Ende des Kontextfensters an nichts erinnern. Anthropic beschreibt das Problem für lange Aufgaben so: Jede neue Sitzung beginnt ohne Erinnerung an die vorige. Die dort gezeigte Lösung besteht aus einem ersten Agenten, der die Umgebung einrichtet, und weiteren Läufen, die je einen Schritt erledigen und den Stand in einer Fortschrittsdatei hinterlassen (Anthropic, 2025).

In einem späteren Beitrag vergleicht Anthropic denselben Auftrag in zwei Aufbauten. Ein einzelner Agent brauchte 20 Minuten und 9 US-Dollar. Ein Harness mit Planer, Erzeuger und Prüfer brauchte 6 Stunden und 200 US-Dollar und lieferte ein deutlich vollständigeres Ergebnis (Anthropic, 2026). Der Unterschied lag allein im Harness.

Derselbe Beitrag enthält den wichtigsten Satz zum Thema: Jeder Baustein eines Harness steht für eine Annahme darüber, was das Modell allein nicht kann, und diese Annahmen sollten mit jedem neuen Modell überprüft werden (Anthropic, 2026). Ein Harness ist also kein Bauwerk, das nur wächst. Teile davon werden mit besseren Modellen überflüssig.

## Harness, Framework oder Guardrail: Wo liegt der Unterschied?

| Begriff | Was es ist | Beispiel |
| --- | --- | --- |
| Modell | Erzeugt Text und Vorschläge für Werkzeugaufrufe | Ein lokales Modell über Ollama |
| Framework | Bausteine für Abläufe, Zustände und Werkzeuge | LangGraph |
| Harness | Das fertige System um das Modell | Claude Code, ein eigener Ablauf mit Prüfung und Freigabe |
| Guardrail | Eine einzelne Schutzprüfung im Harness | Regel: Storno nur vom betroffenen Kunden |
| Evaluation Harness | Infrastruktur, die Agenten testet und bewertet | Ein Testlauf über 200 Mails mit Auswertung |

Der Evaluation Harness ist ein eigenes Ding: Er führt Testfälle aus und zählt Ergebnisse, während der Agent-Harness den Agenten betreibt (Anthropic, 2026). [Guardrails](/glossar/guardrails/) sind Bausteine innerhalb des Harness.

## Worauf kommt es beim Bau eines Harness an?

**Die Schranke gehört in den Code.** Was das Modell nicht darf, sollte der Harness verhindern und nicht der Prompt verbieten. Im Auftragsagenten arbeitet der Agent zusätzlich mit einem ERP-Nutzer, der nur Kunden, Aufträge und Lieferungen schreiben darf.

**Den Endzustand prüfen.** Ein Agent, der „erledigt“ meldet, hat nicht unbedingt etwas erledigt. Verifikation heißt, im Zielsystem nachzusehen.

**Alles aufzeichnen.** Ohne Protokoll jedes Aufrufs lässt sich weder ein Fehler erklären noch eine Messung wiederholen.

**Bausteine messen, bevor sie bleiben.** Jede Prüfung kostet Durchlauf. Ob sie mehr Fehler verhindert als sie Arbeit anhält, zeigt nur ein [Eval](/glossar/llm-evaluation/) mit und ohne diesen Baustein.

Welche Architekturen gegen wuchernde Regeln helfen, beschreibt der Artikel [Guardrails für KI-Agenten](/blog/guardrails-ki-agenten-architektur-sprawl/).
