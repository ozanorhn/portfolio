---
{
  "status": "veroeffentlicht",
  "begriff": "LLM-as-a-Judge",
  "h1": "LLM-as-a-Judge: Definition, Funktionsweise und Grenzen",
  "thema": "ki_grundlagen",
  "alternativeNamen": [
    "LLM als Bewerter",
    "Model Grader",
    "LLM Judge",
    "Modellbasierte Bewertung"
  ],
  "kurzdefinition": "LLM-as-a-Judge ist ein Verfahren, bei dem ein Sprachmodell die Ausgaben eines anderen Modells oder Agenten nach vorgegebenen Kriterien bewertet. Es ersetzt menschliche Prüfer dort, wo Antworten offen formuliert sind und Code sie nicht prüfen kann.",
  "seoTitel": "LLM-as-a-Judge: Definition, Ablauf und Grenzen",
  "seoBeschreibung": "Was ist LLM-as-a-Judge? Wie ein Sprachmodell Antworten bewertet, welche Verzerrungen bekannt sind und wann Prüfregeln aus Code die bessere Wahl sind.",
  "erstveroeffentlicht": "2026-12-31T12:00:00Z",
  "steckbriefAussagen": [
    "LLM-as-a-Judge bedeutet, dass ein Sprachmodell die Ausgabe eines anderen Modells anhand eines Bewertungsrasters einstuft.",
    "Das Verfahren eignet sich für offene Antworten mit mehreren richtigen Lösungen, etwa Zusammenfassungen oder Kundendialoge.",
    "Bekannte Verzerrungen sind die Bevorzugung einer Position, die Bevorzugung langer Antworten und die Bevorzugung eigener Ausgaben.",
    "Ein Modell als Bewerter muss an menschlichen Urteilen geeicht werden, bevor seine Noten etwas bedeuten.",
    "Was sich mit Code eindeutig prüfen lässt, etwa eine Summe oder ein Datenbankeintrag, braucht keinen Bewerter aus einem Modell."
  ],
  "steckbriefFakten": [
    {
      "label": "Begriff geprägt",
      "wert": "Zheng et al., „Judging LLM-as-a-Judge“, Juni 2023 (arXiv 2306.05685)"
    },
    {
      "label": "Übereinstimmung mit Menschen",
      "wert": "über 80 % mit GPT-4 als Bewerter, so hoch wie zwischen Menschen (Zheng et al., 2023)"
    },
    {
      "label": "Bekannte Verzerrungen",
      "wert": "Position, Länge, eigene Ausgaben (Zheng et al., 2023)"
    }
  ],
  "verwandteBegriffe": [
    "llm-evaluation",
    "ki-benchmark",
    "llm-observability",
    "ki-halluzination",
    "guardrails",
    "structured-output",
    "llm"
  ],
  "verwandteArtikel": [
    "ki-agenten-evaluation-metriken-finops-observability"
  ],
  "verwandteProjekte": [
    "belegprobe-ki-rechnungseingang-messen",
    "seo-agent-multi-agent-system"
  ],
  "quellen": [
    {
      "titel": "Zheng et al. (2023): Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena",
      "url": "https://arxiv.org/abs/2306.05685",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "OpenAI API Docs: Evaluation best practices",
      "url": "https://developers.openai.com/api/docs/guides/evaluation-best-practices",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "OpenAI API Docs: Graders",
      "url": "https://developers.openai.com/api/docs/guides/graders",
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
      "frage": "Was bedeutet LLM-as-a-Judge?",
      "antwort": "LLM-as-a-Judge bedeutet, dass ein Sprachmodell als Bewerter eingesetzt wird. Es bekommt die Ausgabe eines anderen Modells oder Agenten und ein Bewertungsraster und gibt ein Urteil zurück, zum Beispiel bestanden oder nicht bestanden. Das Verfahren wird genutzt, wenn Antworten zu offen sind, um sie mit festen Regeln zu prüfen, und menschliche Prüfer zu teuer wären."
    },
    {
      "frage": "Wie zuverlässig ist ein LLM als Bewerter?",
      "antwort": "Das hängt von Aufgabe, Raster und Modell ab. In der Studie, die den Begriff geprägt hat, stimmte GPT-4 als Bewerter in über 80 Prozent der Fälle mit menschlichen Urteilen überein, was dem Wert zwischen zwei Menschen entsprach (Zheng et al., 2023). Für die eigene Aufgabe gilt diese Zahl nicht automatisch: Die Übereinstimmung sollte an einer Stichprobe mit eigenen menschlichen Urteilen gemessen werden."
    },
    {
      "frage": "Welche Verzerrungen hat ein LLM als Bewerter?",
      "antwort": "Beschrieben sind drei Verzerrungen: Ein Bewerter bevorzugt je nach Reihenfolge die erste oder zweite Antwort, er bevorzugt längere Antworten, und er bewertet Ausgaben des eigenen Modells freundlicher (Zheng et al., 2023). Gegenmittel sind vertauschte Reihenfolgen im Paarvergleich und vergleichbare Antwortlängen."
    },
    {
      "frage": "Wann sollte man kein LLM als Bewerter einsetzen?",
      "antwort": "Wenn sich das Ergebnis eindeutig prüfen lässt. Ob eine Summe stimmt, ein Feld gefüllt ist oder ein Auftrag im System steht, entscheidet Code schneller, billiger und jedes Mal gleich. Ein Modell als Bewerter lohnt sich erst bei Fragen wie Tonfall, Vollständigkeit einer Erklärung oder der Qualität einer Zusammenfassung."
    }
  ]
}
---

## Beispiel aus der Praxis

Die [Belegprobe](/projekte/belegprobe-ki-rechnungseingang-messen/) zeigt beide Wege nebeneinander. Jede Lesung eines Belegs durchläuft Prüfstufen: Pflichtangaben, dann eine Rechenprüfung, zuletzt eine zweite Lesung durch ein anderes Modell. Die ersten Stufen sind Code, die letzte ist ein Modell, das die Arbeit des ersten kontrolliert.

Das Ergebnis fällt deutlich aus. Mit der Rechenprüfung aus Code bleiben 5 von 300 Belegen falsch gebucht, und 82 Prozent laufen ohne Mensch durch. Die zweite Lesung drückt die Fehlbuchungen auf 0, hält mit dem hier verwendeten zweiten Modell aber 81 Prozent der Belege an. Der Gegenleser aus einem Modell findet also die Fehler, die Code nicht sieht (falsch gelesene Namen, eine falsche Rechnungsnummer), und er kostet fast den gesamten Durchlauf.

Daraus folgt eine einfache Arbeitsteilung: Was sich nachrechnen lässt, prüft Code. Ein Modell als Bewerter ist die Reserve für das, was nur ein Leser merkt.

## Wie funktioniert LLM-as-a-Judge?

Ein Bewerter aus einem Modell bekommt drei Dinge: die zu bewertende Ausgabe, ein Raster mit Kriterien und oft eine Referenz. Er gibt ein Urteil in festem Format zurück, das sich zählen lässt. Dafür eignet sich [Structured Output](/glossar/structured-output/), damit aus dem Urteil kein Freitext wird.

OpenAI unterscheidet drei Grundformen (OpenAI, Evaluation best practices):

| Form | Was der Bewerter sieht | Typischer Einsatz |
| --- | --- | --- |
| Paarvergleich | Zwei Antworten, er wählt die bessere | Zwei Prompt-Versionen oder Modelle vergleichen |
| Einzelbewertung | Eine Antwort, er vergibt Note oder Urteil | Laufende Qualitätskontrolle im Betrieb |
| Bewertung mit Referenz | Antwort und Musterlösung | Aufgaben mit bekannter richtiger Antwort |

In der API von OpenAI ist ein solcher Bewerter ein eigener Typ neben Zeichenkettenvergleich, Textähnlichkeit und Python-Code; jeder Bewerter liefert eine Note zwischen 0 und 1 (OpenAI, Graders). Anthropic führt als Methoden außerdem Aussagen in natürlicher Sprache, die geprüft werden, und den Konsens mehrerer Bewerter (Anthropic, 2026).

## Wie zuverlässig ist ein Modell als Bewerter?

Der Begriff stammt aus einer Arbeit von Zheng und Kollegen aus dem Juni 2023. Sie verglichen Urteile von Sprachmodellen mit denen von Menschen auf zwei Datensätzen und fanden, dass starke Bewerter wie GPT-4 in über 80 Prozent der Fälle mit menschlichen Präferenzen übereinstimmen. Das entsprach der Übereinstimmung zwischen Menschen untereinander (Zheng et al., 2023).

Dieselbe Arbeit beschreibt die Grenzen:

- **Positionsverzerrung:** Die Reihenfolge der Antworten beeinflusst das Urteil.
- **Längenverzerrung:** Längere Antworten werden besser bewertet, auch wenn sie nicht besser sind.
- **Selbstbevorzugung:** Ein Modell bewertet eigene Ausgaben freundlicher.
- **Begrenztes Schlussfolgern:** Bei Rechen- und Logikaufgaben kann der Bewerter selbst falsch liegen.

Die 80 Prozent gelten für allgemeine Chat-Antworten. Für ein Fachgebiet mit eigenen Regeln sind sie nicht gemessen.

## Wie eicht man ein Modell als Bewerter?

Ein Bewerter ist selbst ein System, das geprüft werden muss. Das Vorgehen dafür ist in den Quellen ähnlich beschrieben.

1. Eine Stichprobe von Ausgaben wird von Fachleuten bewertet. Diese Urteile sind die Referenz.
2. Der Bewerter aus dem Modell beurteilt dieselbe Stichprobe.
3. Wo beide abweichen, wird das Raster geschärft. OpenAI nennt das ein Eval für den Bewerter, mit menschlichen Urteilen als Referenz (OpenAI, Graders).
4. Erst wenn die Übereinstimmung stabil ist, bewertet das Modell größere Mengen.

Anthropic empfiehlt zusätzlich einen Ausweg für den Bewerter: Er soll „Unknown“ zurückgeben dürfen, wenn ihm Information fehlt, damit er kein Urteil erfindet (Anthropic, 2026). OpenAI rät zu Bestanden oder Nicht bestanden statt feiner Notenskalen und dazu, den Bewerter vor dem Urteil begründen zu lassen (OpenAI, Evaluation best practices).

## LLM-as-a-Judge oder Prüfregeln aus Code?

| Merkmal | Prüfregel aus Code | Modell als Bewerter |
| --- | --- | --- |
| Geeignet für | Zahlen, Formate, Endzustand im System | Tonfall, Vollständigkeit, offene Antworten |
| Ergebnis bei gleicher Eingabe | Immer gleich | Kann schwanken |
| Kosten je Prüfung | Praktisch null | Ein Modellaufruf |
| Fehlerart | Übersieht alles, was nicht als Regel formuliert ist | Kann plausibel klingende Fehlurteile liefern |
| Kontrolle | Unit-Tests, Mutationstest | Abgleich mit menschlichen Urteilen |

Beide ergänzen sich. Ein [Eval](/glossar/llm-evaluation/) für einen Agenten prüft den Endzustand mit Code und die Gesprächsqualität mit einem Modell. Im Multi-Agent-Test des [SEO-Agenten](/projekte/seo-agent-multi-agent-system/) übernahm ein Kritiker diese zweite Rolle und prüfte die Analysen der Fachrollen.

Ein Bewerter aus einem Modell ist außerdem kein [Guardrail](/glossar/guardrails/) im strengen Sinn. Er kann im Betrieb als Prüfung vor einer Aktion laufen, bleibt dabei aber ein Modell, das sich irren und durch manipulierte Eingaben täuschen lassen kann.
