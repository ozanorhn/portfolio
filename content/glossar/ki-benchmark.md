---
{
  "status": "veroeffentlicht",
  "begriff": "KI-Benchmark",
  "h1": "KI-Benchmark: Definition, Beispiele und Aussagekraft",
  "thema": "ki_grundlagen",
  "alternativeNamen": [
    "LLM-Benchmark",
    "Modell-Benchmark",
    "AI Benchmark"
  ],
  "kurzdefinition": "Ein KI-Benchmark ist ein fester, öffentlich beschriebener Satz von Aufgaben, an dem verschiedene KI-Modelle unter gleichen Bedingungen gemessen und verglichen werden. Das Ergebnis ist meist ein Anteil gelöster Aufgaben.",
  "seoTitel": "KI-Benchmark: Definition, Beispiele und Grenzen",
  "seoBeschreibung": "Was ist ein KI-Benchmark? Beispiele wie MMLU und SWE-bench, warum Kontamination Ergebnisse verfälscht und was die Zahlen für eigene Projekte sagen.",
  "erstveroeffentlicht": "2026-12-31T12:00:00Z",
  "steckbriefAussagen": [
    "Ein KI-Benchmark misst viele Modelle an denselben Aufgaben und macht sie dadurch vergleichbar.",
    "Öffentliche Benchmarks verlieren an Aussagekraft, wenn ihre Aufgaben und Lösungen in Trainingsdaten gelangen; das heißt Kontamination.",
    "OpenAI berichtet seit Februar 2026 keine Ergebnisse für SWE-bench Verified mehr und begründet das mit Kontamination und fehlerhaften Tests.",
    "Ein hoher Benchmark-Wert sagt, dass ein Modell eine fremde Aufgabe löst, und nichts darüber, wie es mit eigenen Daten und Regeln abschneidet.",
    "Für die Modellwahl in einem Projekt ist ein eigener Testsatz mit wenigen Dutzend echten Fällen aussagekräftiger als jede Bestenliste."
  ],
  "steckbriefFakten": [
    {
      "label": "MMLU",
      "wert": "57 Fachgebiete, Multiple Choice (Hendrycks et al., 2020)"
    },
    {
      "label": "SWE-bench",
      "wert": "2.294 Aufgaben aus GitHub-Issues in 12 Python-Repositories (Jimenez et al., 2023)"
    },
    {
      "label": "SWE-bench Verified",
      "wert": "500 von Fachleuten geprüfte Aufgaben, veröffentlicht August 2024 (OpenAI)"
    },
    {
      "label": "Fehlerhafte Tests in der Nachprüfung",
      "wert": "59,4 % von 138 geprüften Aufgaben (OpenAI, Februar 2026)"
    }
  ],
  "verwandteBegriffe": [
    "llm-evaluation",
    "llm-as-a-judge",
    "llm",
    "lokales-llm",
    "ki-agent",
    "ki-halluzination"
  ],
  "verwandteArtikel": [
    "ki-agenten-evaluation-metriken-finops-observability"
  ],
  "verwandteProjekte": [
    "belegprobe-ki-rechnungseingang-messen",
    "auftragsagent-ki-agent-erp-fehlaktionen"
  ],
  "quellen": [
    {
      "titel": "OpenAI (2026): Why SWE-bench Verified no longer measures frontier coding capabilities",
      "url": "https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Jimenez et al. (2023): SWE-bench: Can Language Models Resolve Real-World GitHub Issues?",
      "url": "https://arxiv.org/abs/2310.06770",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Hendrycks et al. (2020): Measuring Massive Multitask Language Understanding",
      "url": "https://arxiv.org/abs/2009.03300",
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
      "frage": "Was ist ein KI-Benchmark?",
      "antwort": "Ein KI-Benchmark ist ein festgelegter Satz von Aufgaben mit bekannter Bewertung, an dem verschiedene KI-Modelle gemessen werden. Weil alle Modelle dieselben Aufgaben bekommen, lassen sich die Ergebnisse vergleichen. Bekannte Beispiele sind MMLU für Wissensfragen und SWE-bench für Programmieraufgaben."
    },
    {
      "frage": "Wie aussagekräftig sind KI-Benchmarks?",
      "antwort": "Benchmarks zeigen grob, wie sich Modelle über die Zeit entwickeln. Für eine einzelne Anwendung sind sie ein schwacher Hinweis, weil sie fremde Aufgaben messen. Dazu kommen zwei bekannte Probleme: Aufgaben gelangen in Trainingsdaten, und ein Teil der Tests ist fehlerhaft. OpenAI fand bei einer Nachprüfung von 138 Aufgaben aus SWE-bench Verified in 59,4 Prozent Mängel in Test oder Aufgabenbeschreibung (OpenAI, Februar 2026)."
    },
    {
      "frage": "Was bedeutet Kontamination bei Benchmarks?",
      "antwort": "Kontamination bedeutet, dass Aufgaben oder Lösungen eines Benchmarks in den Trainingsdaten eines Modells enthalten waren. Das Modell erkennt die Aufgabe dann wieder, statt sie zu lösen, und der Wert überschätzt sein Können. Besonders anfällig sind Benchmarks aus öffentlich zugänglichem Material wie GitHub-Repositories."
    },
    {
      "frage": "Welcher Benchmark ist der richtige für meine Modellwahl?",
      "antwort": "Meist keiner allein. Eine Bestenliste hilft, zwei oder drei Kandidaten auszuwählen. Die Entscheidung sollte ein eigener Test treffen: einige Dutzend Fälle aus der echten Aufgabe, eine klare Regel für richtig und falsch und derselbe Ablauf für jedes Modell. So zeigt sich, ob ein kleineres oder lokales Modell für die Aufgabe genügt."
    }
  ]
}
---

## Beispiel aus der Praxis

Im [Auftragsagenten](/projekte/auftragsagent-ki-agent-erp-fehlaktionen/) buchen drei lokale Modelle dieselben 200 erfundenen Bestell-Mails in ein ERP. Ohne Schutzregeln sind je nach Modell 17 bis 44 Mails falsch gebucht. Das schwächste Ergebnis kommt von einem Modell, das auf Belege spezialisiert ist und in seiner eigenen Disziplin sehr gut liest; in der [Belegprobe](/projekte/belegprobe-ki-rechnungseingang-messen/) erkennt es 97,9 Prozent der Felder richtig.

Eine Bestenliste hätte diese Reihenfolge nicht vorhergesagt. Ein Modell, das Felder aus Rechnungen zieht, ist deshalb noch kein guter Agent mit Werkzeugen. Erst der eigene Testsatz mit der eigenen Zählweise hat gezeigt, welches Modell für welche Aufgabe taugt.

Beide Messungen sind selbst kleine Benchmarks mit denselben Schwächen wie die großen: Die Daten sind synthetisch, und das Spezialmodell wurde auf Belegen desselben Generators trainiert. Das steht als Grenze neben den Zahlen.

## Wie funktioniert ein KI-Benchmark?

Ein Benchmark besteht aus drei Teilen: einem Aufgabensatz, einer Regel für die Bewertung und einer Kennzahl. Alle Modelle bekommen dieselben Aufgaben, und die Kennzahl fasst zusammen, wie viele davon gelöst wurden.

Die Bauart hat sich verändert. Frühe Benchmarks stellten Wissensfragen mit Auswahlantworten. MMLU prüft 57 Fachgebiete von Grundschulmathematik bis Recht (Hendrycks et al., 2020). Neuere Benchmarks lassen einen Agenten in einer Umgebung arbeiten und prüfen das Ergebnis. SWE-bench gibt einem Modell eine Codebasis und ein echtes GitHub-Issue und lässt die Tests des Projekts entscheiden, ob die Änderung stimmt (Jimenez et al., 2023).

| Benchmark | Aufgabe | Bewertung | Umfang |
| --- | --- | --- | --- |
| MMLU | Wissensfragen mit Auswahlantworten | Anteil richtiger Antworten | 57 Fachgebiete |
| SWE-bench | Echte GitHub-Issues beheben | Tests des Projekts laufen durch | 2.294 Aufgaben aus 12 Python-Repositories |
| SWE-bench Verified | Von Fachleuten geprüfte Teilmenge | Wie SWE-bench | 500 Aufgaben |

Quellen: Hendrycks et al. (2020), Jimenez et al. (2023), OpenAI (2026). Als SWE-bench im Oktober 2023 erschien, löste das beste Modell 1,96 Prozent der Aufgaben (Jimenez et al., 2023). Anthropic nennt für SWE-bench Verified einen Anstieg von 40 auf über 80 Prozent innerhalb eines Jahres (Anthropic, 2026).

## Warum verlieren Benchmarks an Aussagekraft?

Am 23. Februar 2026 hat OpenAI erklärt, keine Ergebnisse für SWE-bench Verified mehr zu berichten, und anderen Modellanbietern dasselbe empfohlen. Der Beitrag nennt zwei Gründe (OpenAI, 2026).

**Tests lehnen richtige Lösungen ab.** OpenAI ließ 138 Aufgaben nachprüfen, die das Modell o3 über 64 Läufe nicht zuverlässig löste. In 59,4 Prozent fanden die Prüfer Mängel. 35,5 Prozent hatten zu enge Tests, die eine bestimmte Umsetzung verlangten, und 18,8 Prozent prüften Funktionen, die in der Aufgabe gar nicht standen.

**Modelle kennen die Lösungen.** Die Aufgaben stammen aus öffentlichen Repositories, die auch in Trainingsdaten landen. OpenAI zeigte an Beispielen, dass Modelle verschiedener Anbieter Details aus Aufgabenbeschreibung und Musterlösung wiedergeben konnten, zum Teil allein anhand der Aufgabennummer.

Das Fazit des Beitrags: Verbesserungen bei SWE-bench Verified spiegelten zunehmend, wie viel ein Modell im Training von dem Benchmark gesehen hat, und nicht mehr seine Fähigkeit zur Softwareentwicklung. Als Übergang empfiehlt OpenAI SWE-bench Pro und privat geschriebene Aufgaben (OpenAI, 2026).

Ein drittes Problem ist die Konfiguration. Anthropic berichtet von Aufgaben in einem anderen Benchmark, bei denen die Anweisung ein Ziel nannte, die Bewertung aber verlangte, dieses Ziel zu übertreffen. Modelle, die der Anweisung folgten, schnitten dadurch schlechter ab als solche, die sie ignorierten (Anthropic, 2026).

## Was ist der Unterschied zwischen Benchmark und Eval?

| Merkmal | Benchmark | Eval |
| --- | --- | --- |
| Zweck | Modelle untereinander vergleichen | Prüfen, ob das eigene System gut genug ist |
| Aufgaben | Öffentlich, für alle gleich | Aus der eigenen Anwendung |
| Geprüft wird | Meist das Modell in einer Standardumgebung | Modell, Prompt, Werkzeuge und Prüfregeln zusammen |
| Risiko | Kontamination, Sättigung | Zu kleine oder zu bequeme Stichprobe |

Die Grenze ist fließend. Anthropic beschreibt, dass ein Agent immer zusammen mit seiner Umgebung bewertet wird, auch in einem Benchmark (Anthropic, 2026). Wer zwei Ergebnisse vergleicht, sollte deshalb prüfen, ob dieselbe Umgebung und dieselben Einstellungen verwendet wurden. Der Aufbau eigener Tests steht im Eintrag [LLM-Evaluation](/glossar/llm-evaluation/).

## Worauf sollte man bei Benchmark-Zahlen achten?

**Datum und Version.** Ein Benchmark von 2024 kann 2026 in Trainingsdaten enthalten sein. Ohne Datum ist eine Zahl kaum einzuordnen.

**Wer gemessen hat.** Anbieter messen ihre eigenen Modelle. Unabhängige Wiederholungen mit derselben Umgebung sind seltener, als die Bestenlisten vermuten lassen.

**Abstand und Streuung.** Wenige Prozentpunkte Unterschied können innerhalb der Schwankung zwischen zwei Läufen liegen. OpenAI nennt für die sechs Monate vor Februar 2026 einen Anstieg von 74,9 auf 80,9 Prozent und stellt selbst die Frage, ob die verbleibenden Fehler an den Modellen oder am Datensatz liegen (OpenAI, 2026).

**Nähe zur eigenen Aufgabe.** Ein Programmier-Benchmark sagt wenig über das Lesen deutscher Rechnungen. Bei [lokalen Modellen](/glossar/lokales-llm/) läuft zudem meist eine [quantisierte](/glossar/quantisierung/) Fassung, und weniger Bits kosten etwas Genauigkeit. Ein Wert für das Originalmodell gilt dann nicht ohne Weiteres für die Datei auf dem eigenen Rechner.
