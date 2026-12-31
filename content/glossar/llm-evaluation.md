---
{
  "status": "veroeffentlicht",
  "begriff": "LLM-Evaluation (Evals)",
  "h1": "LLM-Evaluation (Evals): Definition, Aufbau und Beispiele",
  "thema": "ki_grundlagen",
  "alternativeNamen": [
    "Evals",
    "KI-Evaluation",
    "Agent Evals",
    "LLM Evaluation"
  ],
  "kurzdefinition": "LLM-Evaluation ist das systematische Messen, wie gut ein Sprachmodell oder ein KI-Agent eine festgelegte Aufgabe löst. Ein Eval besteht aus Testfällen mit Erfolgskriterien und einer Bewertung, die sich bei jeder Änderung wiederholen lässt.",
  "seoTitel": "LLM-Evaluation (Evals): Definition und Aufbau",
  "seoBeschreibung": "Was sind Evals? Aufbau aus Testfällen, Läufen und Bewertern, Unterschied zu Benchmarks und Software-Tests, mit Messwerten aus zwei eigenen Projekten.",
  "erstveroeffentlicht": "2026-12-31T12:00:00Z",
  "steckbriefAussagen": [
    "Ein Eval besteht aus Testfällen mit Erfolgskriterien, mehreren Läufen je Fall und einem Bewerter, der jeden Lauf als bestanden oder nicht bestanden einstuft.",
    "Bewertet wird bei Agenten der Endzustand im System, also was tatsächlich gebucht oder geändert wurde, und nicht der Satz, den der Agent am Ende schreibt.",
    "Bewerter aus Code sind schnell, billig und wiederholbar; ein Modell als Bewerter kommt dort zum Einsatz, wo es mehrere richtige Antworten gibt.",
    "Weil Modellausgaben schwanken, gehört zu jeder Quote die Zahl der Läufe und ein Unsicherheitsbereich.",
    "Ein Eval misst das ganze System aus Modell, Prompt, Werkzeugen und Prüfregeln, ein Benchmark vergleicht Modelle an einer fremden Aufgabe."
  ],
  "steckbriefFakten": [
    {
      "label": "Bausteine eines Evals",
      "wert": "Task, Trial, Grader, Transcript, Outcome (Anthropic, 2026)"
    },
    {
      "label": "Arten von Bewertern",
      "wert": "Code, Modell, Mensch (Anthropic, 2026)"
    },
    {
      "label": "pass^k bei 75 % Erfolg je Lauf, drei Läufe",
      "wert": "rund 42 % (Anthropic, 2026)"
    },
    {
      "label": "Zielwert für Regressions-Evals",
      "wert": "nahe 100 % bestandene Fälle (Anthropic, 2026)"
    }
  ],
  "verwandteBegriffe": [
    "llm-as-a-judge",
    "ki-benchmark",
    "llm-observability",
    "ki-agent",
    "guardrails",
    "human-in-the-loop",
    "ki-halluzination",
    "structured-output"
  ],
  "verwandteArtikel": [
    "ki-agenten-evaluation-metriken-finops-observability"
  ],
  "verwandteProjekte": [
    "belegprobe-ki-rechnungseingang-messen",
    "auftragsagent-ki-agent-erp-fehlaktionen",
    "ki-agenten-release-check"
  ],
  "quellen": [
    {
      "titel": "Anthropic Engineering (2026): Demystifying evals for AI agents",
      "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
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
      "titel": "InfoQ (2026): AI, ML and Data Engineering Trends Report 2026",
      "url": "https://www.infoq.com/articles/ai-ml-data-engineering-trends-2026",
      "abgerufen": "2026-12-31"
    }
  ],
  "faq": [
    {
      "frage": "Was sind Evals bei KI?",
      "antwort": "Evals sind wiederholbare Tests für KI-Anwendungen. Ein Eval gibt einem Sprachmodell oder Agenten festgelegte Aufgaben, prüft das Ergebnis gegen vorher definierte Erfolgskriterien und zählt, wie oft die Aufgabe gelingt. So lässt sich nach jeder Änderung an Prompt, Modell oder Werkzeugen sagen, ob das System besser oder schlechter geworden ist."
    },
    {
      "frage": "Was ist der Unterschied zwischen einem Eval und einem Benchmark?",
      "antwort": "Ein Benchmark ist ein öffentlicher, für alle gleicher Aufgabensatz, mit dem Modelle untereinander verglichen werden. Ein Eval ist auf die eigene Anwendung zugeschnitten und prüft das ganze System mit eigenem Prompt, eigenen Daten und eigenen Regeln. Ein Modell kann in einem Benchmark vorn liegen und in der eigenen Aufgabe trotzdem schlechter abschneiden als ein kleineres."
    },
    {
      "frage": "Wie viele Testfälle braucht ein Eval?",
      "antwort": "Für den Anfang genügen wenige Dutzend Fälle, wenn sie aus echten Fehlern und typischen Aufgaben stammen. Wichtiger als die Menge ist, dass zwei Fachleute unabhängig voneinander zum selben Urteil kämen, ob ein Fall bestanden ist. Je kleiner die Stichprobe, desto breiter ist der Unsicherheitsbereich, deshalb sollte er neben jeder Quote stehen."
    },
    {
      "frage": "Warum reicht ein einzelner Testlauf nicht aus?",
      "antwort": "Sprachmodelle liefern bei gleicher Eingabe nicht immer dieselbe Ausgabe. Ein Fall, der einmal besteht, kann beim nächsten Lauf scheitern. Deshalb werden pro Fall mehrere Läufe gemacht und ausgewertet, wie oft der Agent Erfolg hat. Für Anwendungen, die verlässlich sein müssen, zählt die Wahrscheinlichkeit, dass alle Läufe gelingen."
    },
    {
      "frage": "Wer bewertet die Ergebnisse in einem Eval?",
      "antwort": "Es gibt drei Arten von Bewertern: Code, ein zweites Sprachmodell und Menschen. Code prüft, was sich eindeutig feststellen lässt, etwa ob ein Datensatz existiert oder eine Summe stimmt. Ein Modell als Bewerter eignet sich für offene Antworten, muss aber an menschlichen Urteilen geeicht werden. Menschen liefern das Referenzurteil und sind dafür langsam und teuer."
    }
  ]
}
---

## Beispiel aus der Praxis

Die [Belegprobe](/projekte/belegprobe-ki-rechnungseingang-messen/) ist ein Eval für einen KI-Rechnungseingang. Zwei lokale Modelle lesen 300 synthetische deutsche Belege, und die Auswertung ordnet jeden Beleg einem von vier Ausgängen zu: richtig gebucht, falsch gebucht, zu Recht angehalten, unnötig angehalten. Gezählt wird also der Schaden, den eine falsche Buchung anrichtet, und nicht die Zahl richtig gelesener Felder.

Dieser Unterschied ist das Ergebnis. Das auf Belege trainierte Modell liest 97,9 Prozent der Felder richtig und bucht ungeprüft trotzdem 41 von 300 Belegen falsch, 30 davon sind Mahnungen und Lieferscheine. Mit einer Weiche für E-Rechnungen und einer Rechenprüfung aus Code bleiben 5 (1,7 Prozent, 95-Prozent-Bereich 0,7 bis 3,8). Der Bewerter ist reiner Code und braucht weder Modell noch Grafikkarte, deshalb rechnet GitHub Actions die veröffentlichten Zahlen bei jedem Push nach.

Der [Auftragsagent](/projekte/auftragsagent-ki-agent-erp-fehlaktionen/) überträgt dieselbe Zählweise auf einen Agenten mit Schreibrechten. Er bucht 200 erfundene Bestell-Mails in ein ERP, und bewertet wird, was danach im ERP steht. Was das Modell dazu schreibt, zählt nicht.

## Wie ist ein Eval aufgebaut?

Anthropic beschreibt die Bausteine in einem Leitfaden für Agenten-Evals (Anthropic, 2026). Die Begriffe haben sich in vielen Werkzeugen durchgesetzt.

| Baustein | Englisch | Bedeutung |
| --- | --- | --- |
| Testfall | Task | Eine einzelne Aufgabe mit festen Eingaben und Erfolgskriterien |
| Lauf | Trial | Ein Versuch an einem Testfall; wegen schwankender Ausgaben meist mehrere |
| Bewerter | Grader | Logik, die einen Aspekt des Ergebnisses einstuft |
| Protokoll | Transcript, Trace | Vollständiger Mitschnitt eines Laufs mit Ausgaben und Werkzeugaufrufen |
| Endzustand | Outcome | Was am Ende im System steht |
| Testumgebung | Evaluation Harness | Infrastruktur, die Fälle ausführt, mitschneidet, bewertet und zusammenzählt |

Der Unterschied zwischen Protokoll und Endzustand ist bei Agenten entscheidend. Anthropic nennt als Beispiel einen Agenten für Flugbuchungen: Im Protokoll steht am Ende „Ihr Flug wurde gebucht“, der Endzustand ist die Frage, ob in der Datenbank eine Reservierung existiert (Anthropic, 2026).

OpenAI beschreibt den Ablauf in fünf Schritten: Ziel festlegen, Datensatz sammeln, Metriken definieren, Läufe vergleichen und danach bei jeder Änderung weiter auswerten (OpenAI, Evaluation best practices). Als Fehlerbild nennt die Dokumentation unter anderem „vibe-based evals“, also das Gefühl, es funktioniere schon.

## Welche Arten von Bewertern gibt es?

| Bewerter | Typische Prüfungen | Stärke | Schwäche |
| --- | --- | --- | --- |
| Code | Zeichenkettenvergleich, Tests, Endzustand prüfen, Werkzeugaufrufe zählen | Schnell, billig, objektiv, wiederholbar | Scheitert an gültigen Varianten, die das Muster nicht trifft |
| Modell | Bewertungsraster, Paarvergleich, Abgleich mit Referenzantwort | Erfasst Nuancen und offene Antworten | Schwankt, kostet mehr, muss an Menschen geeicht werden |
| Mensch | Fachprüfung, Stichproben, A/B-Test | Referenzurteil | Teuer und langsam |

Die Einordnung folgt Anthropic (2026). Die Empfehlung dort lautet: Bewerter aus Code, wo es geht, ein Modell als Bewerter, wo es nötig ist, und Menschen gezielt zur Absicherung. Das Bewerten durch ein zweites Modell hat einen eigenen Eintrag: [LLM-as-a-Judge](/glossar/llm-as-a-judge/).

In beiden Messprojekten oben bewertet ausschließlich Code. Das geht, weil die Aufgabe einen prüfbaren Endzustand hat: Ein Betrag stimmt oder stimmt nicht, ein Auftrag steht im ERP oder nicht.

## Was unterscheidet Evals von Benchmarks und Software-Tests?

Ein [KI-Benchmark](/glossar/ki-benchmark/) vergleicht Modelle an einer öffentlichen Aufgabe. Ein Eval beantwortet eine engere Frage: Löst dieses System diese Aufgabe gut genug? Anthropic formuliert es für Agenten so: Bewertet werden immer Modell und Agent-Harness zusammen (Anthropic, 2026). Der Trendbericht von InfoQ nennt 2026 das Jahr der KI-Evaluationen und ordnet sie bei den frühen Anwendern ein (InfoQ, 2026).

Von einem Unit-Test unterscheidet sich ein Eval durch die Streuung. Derselbe Fall kann einmal gelingen und einmal scheitern. Das Ergebnis ist deshalb ein Anteil mit Unsicherheitsbereich und kein einfaches Bestanden.

Anthropic trennt außerdem zwei Zwecke. Capability-Evals fragen, was ein Agent überhaupt kann, und starten mit niedriger Quote. Regressions-Evals fragen, ob er noch alles kann, was er konnte, und sollten nahe 100 Prozent liegen (Anthropic, 2026). Der [Release-Check für KI-Agenten](/projekte/ki-agenten-release-check/) ist ein Regressions-Eval: Er vergleicht zwei Prompt-Versionen an 30 Tickets und sperrt jede Version mit einem kritischen Fehler.

## Wie geht man mit schwankenden Ergebnissen um?

Zwei Kennzahlen beschreiben mehrere Läufe. pass@k ist die Wahrscheinlichkeit, dass unter k Versuchen mindestens einer gelingt. pass^k ist die Wahrscheinlichkeit, dass alle k Versuche gelingen. Bei 75 Prozent Erfolg je Lauf und drei Läufen liegt pass^k bei rund 42 Prozent (Anthropic, 2026).

Welche Zahl zählt, hängt vom Produkt ab. Für ein Werkzeug, bei dem ein Treffer genügt, passt pass@k. Für einen Agenten, der Buchungen ausführt, zählt pass^k, weil jeder einzelne Lauf stimmen muss.

Im Auftragsagenten zeigte ein Kontrolllauf, wie groß die Streuung sein kann: Zwei Modelle verhielten sich bei Temperatur 0 in allen 200 Fällen wie im ersten Lauf, ein drittes mit Denkmodus machte nur in 152 von 200 Fällen dieselben Aufrufe. Ein einzelner Lauf ist dort eine Stichprobe.

## Welche Fehler passieren bei Evals?

**Die falsche Größe messen.** Feldgenauigkeit, Antwortlänge oder eine Durchschnittsnote sagen wenig, wenn ein einzelner Fehler teuer ist. Die Kennzahl sollte das Ereignis zählen, das im Betrieb schadet.

**Unklare Testfälle.** Ein Fall ist gut, wenn zwei Fachleute unabhängig zum selben Urteil kommen. Bleibt die Quote bei null, liegt das bei aktuellen Modellen meist an einem kaputten Testfall und nicht am Agenten (Anthropic, 2026).

**Bewerter ohne Kontrolle.** Auch ein Bewerter kann falsch liegen. In der Belegprobe baut ein Mutationstest typische Lesefehler in rund 2.300 richtige Belege ein und misst, welche davon die Prüfregeln fangen: Zahlen fast immer, Rechnungsnummer, Datum und Aussteller nie.

**Auf den eigenen Testsatz optimieren.** Wer Regeln und Testfälle selbst schreibt und so lange dreht, bis die Quote stimmt, misst am Ende die eigene Anpassung. Grenzen wie synthetische Daten gehören deshalb neben das Ergebnis.

Welche Metriken über eine Automatisierungsquote hinaus sinnvoll sind, beschreibt der Artikel [KI-Agenten Evaluation](/blog/ki-agenten-evaluation-metriken-finops-observability/).
