---
{
  "status": "veroeffentlicht",
  "begriff": "Fine-Tuning",
  "h1": "Fine-Tuning: Definition, LoRA und Abgrenzung zu RAG",
  "thema": "ki_grundlagen",
  "alternativeNamen": [
    "Feinabstimmung",
    "Finetuning",
    "LoRA",
    "PEFT",
    "Modell nachtrainieren"
  ],
  "kurzdefinition": "Fine-Tuning ist das Nachtrainieren eines fertigen Sprachmodells mit eigenen Beispielen, damit es eine bestimmte Aufgabe, ein Format oder einen Stil zuverlässiger beherrscht. Dabei ändern sich Gewichte des Modells, anders als bei Prompts oder RAG.",
  "seoTitel": "Fine-Tuning: Definition, LoRA und Vergleich mit RAG",
  "seoBeschreibung": "Was ist Fine-Tuning? Wie LoRA und QLoRA das Nachtrainieren bezahlbar machen, wann es sich gegenüber RAG und Prompts lohnt und was sich 2026 geändert hat.",
  "erstveroeffentlicht": "2026-12-31T12:00:00Z",
  "steckbriefAussagen": [
    "Fine-Tuning trainiert ein vorhandenes Modell mit eigenen Beispielen weiter und verändert dabei dessen Verhalten dauerhaft.",
    "Mit LoRA bleiben die ursprünglichen Gewichte eingefroren; trainiert werden nur kleine Zusatzmatrizen, was Rechen- und Speicherbedarf stark senkt.",
    "Fine-Tuning verbessert Verhalten wie Format, Ton und Spezialaufgaben; aktuelles oder häufig wechselndes Wissen gehört in RAG.",
    "OpenAI hat sein Fine-Tuning zur Selbstbedienung am 15. Dezember 2026 eingestellt; praktisch relevant ist Fine-Tuning Ende 2026 vor allem für offene Modelle.",
    "Ein nachtrainiertes Modell ist nur so gut wie seine Trainingsdaten und muss an Daten gemessen werden, die es nicht gesehen hat."
  ],
  "steckbriefFakten": [
    {
      "label": "LoRA veröffentlicht",
      "wert": "17. Juni 2021 (Hu et al., arXiv 2106.09685)"
    },
    {
      "label": "LoRA gegenüber vollem Fine-Tuning von GPT-3 175B",
      "wert": "10.000-mal weniger trainierbare Parameter, 3-mal weniger GPU-Speicher (Hu et al., 2021)"
    },
    {
      "label": "QLoRA",
      "wert": "65-Milliarden-Parameter-Modell auf einer GPU mit 48 GB (Dettmers et al., 2023)"
    },
    {
      "label": "OpenAI Self-Serve Fine-Tuning",
      "wert": "eingestellt am 15. Dezember 2026 (OpenAI)"
    }
  ],
  "verwandteBegriffe": [
    "llm",
    "lokales-llm",
    "quantisierung",
    "rag",
    "llm-evaluation",
    "ki-benchmark",
    "system-prompt",
    "embeddings"
  ],
  "verwandteArtikel": [
    "company-brain-aufbauen-rag-architektur"
  ],
  "verwandteProjekte": [
    "belegprobe-ki-rechnungseingang-messen",
    "auftragsagent-ki-agent-erp-fehlaktionen"
  ],
  "quellen": [
    {
      "titel": "Hu et al. (2021): LoRA: Low-Rank Adaptation of Large Language Models",
      "url": "https://arxiv.org/abs/2106.09685",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Dettmers et al. (2023): QLoRA: Efficient Finetuning of Quantized LLMs",
      "url": "https://arxiv.org/abs/2305.14314",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Hugging Face: PEFT Documentation",
      "url": "https://huggingface.co/docs/peft/index",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "OpenAI API Docs: Model optimization",
      "url": "https://developers.openai.com/api/docs/guides/model-optimization",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "OpenAI API Docs: Deprecations",
      "url": "https://developers.openai.com/api/docs/deprecations",
      "abgerufen": "2026-12-31"
    }
  ],
  "faq": [
    {
      "frage": "Was ist Fine-Tuning?",
      "antwort": "Fine-Tuning ist das Weitertrainieren eines bereits trainierten Sprachmodells mit eigenen Beispielen. Das Modell bekommt Paare aus Eingabe und gewünschter Ausgabe und passt seine Gewichte so an, dass es diese Art von Aufgabe besser löst. Im Unterschied zu einem Prompt bleibt die Änderung dauerhaft im Modell."
    },
    {
      "frage": "Was ist der Unterschied zwischen Fine-Tuning und RAG?",
      "antwort": "Fine-Tuning verändert das Modell, RAG verändert, was das Modell zu lesen bekommt. Fine-Tuning eignet sich für Verhalten: ein festes Ausgabeformat, einen Ton, eine eng umrissene Spezialaufgabe. RAG eignet sich für Wissen, das sich ändert oder belegt werden muss, weil die Quelle austauschbar bleibt und zitiert werden kann. Viele Systeme nutzen RAG und kommen ohne Fine-Tuning aus."
    },
    {
      "frage": "Was ist LoRA?",
      "antwort": "LoRA steht für Low-Rank Adaptation und ist ein Verfahren für sparsames Fine-Tuning. Die ursprünglichen Gewichte des Modells bleiben eingefroren. Trainiert werden nur kleine zusätzliche Matrizen, die in die Schichten eingefügt werden. Das Ergebnis ist ein kleiner Adapter, der sich getrennt vom Basismodell speichern und austauschen lässt (Hu et al., 2021)."
    },
    {
      "frage": "Kann ich Modelle von OpenAI noch selbst feinabstimmen?",
      "antwort": "Nicht mehr über die Selbstbedienung. OpenAI hat die Fine-Tuning-API zur Selbstbedienung und den zugehörigen Bereich im Dashboard am 15. Dezember 2026 eingestellt. Bereits feinabgestimmte Modelle bleiben nutzbar, bis ihre Basismodelle abgeschaltet werden (OpenAI, Stand: Dezember 2026). Wer neu anfängt, arbeitet mit offenen Modellen oder prüft die Angebote anderer Anbieter."
    },
    {
      "frage": "Wie viele Beispiele braucht man für Fine-Tuning?",
      "antwort": "Eine feste Zahl gibt es nicht; sie hängt von Aufgabe, Modell und Verfahren ab. Wichtiger als die Menge ist, dass die Beispiele die spätere Aufgabe abbilden und dass ein Teil davon zurückgehalten wird. An diesem zurückgehaltenen Teil zeigt sich, ob das Modell etwas gelernt hat oder die Trainingsbeispiele nur wiedergibt."
    }
  ]
}
---

## Beispiel aus der Praxis

In der [Belegprobe](/projekte/belegprobe-ki-rechnungseingang-messen/) tritt das auf Belege trainierte Modell Belegant 4B gegen ein allgemeines Modell an. Beide laufen über Ollama auf einem Mac. Das Spezialmodell liest 97,9 Prozent der Felder richtig. Das ist der Gewinn, den Fine-Tuning verspricht: Ein kleines, lokal laufendes Modell beherrscht eine eng umrissene Aufgabe sehr gut.

Die Messung zeigt auch die Grenze. Ungeprüft bucht dasselbe Modell 41 von 300 Belegen falsch, 30 davon Mahnungen und Lieferscheine, die gar keine Rechnungen sind. Das Training hat ihm beigebracht, Felder zu lesen. Die Frage, ob ein Dokument überhaupt gebucht werden soll, beantworten erst Prüfregeln aus Code.

Im [Auftragsagenten](/projekte/auftragsagent-ki-agent-erp-fehlaktionen/) schneidet dieses Spezialmodell als Agent mit Werkzeugen am schwächsten ab: 44 von 200 Mails ohne Schutz falsch gebucht, gegenüber 17 und 18 bei den beiden allgemeinen Modellen. Ein feinabgestimmtes Modell ist in seiner Disziplin stark und außerhalb davon nicht automatisch brauchbar.

## Wie funktioniert Fine-Tuning?

Ein Sprachmodell entsteht in zwei Schritten. Im Vortraining lernt es aus sehr großen Textmengen Sprache und Weltwissen. Fine-Tuning setzt danach an: Das fertige Modell bekommt eine kleinere Menge gezielter Beispiele und passt seine Gewichte daran an.

Beim vollen Fine-Tuning werden alle Gewichte verändert. Das braucht bei großen Modellen viel Rechenleistung und erzeugt für jede Aufgabe eine vollständige Kopie des Modells. Deshalb haben sich sparsame Verfahren durchgesetzt, die unter dem Begriff PEFT zusammengefasst werden: Parameter-Efficient Fine-Tuning. Sie trainieren nur einen kleinen Teil zusätzlicher Parameter und lassen den Rest unverändert (Hugging Face, PEFT).

## Was sind LoRA und QLoRA?

LoRA ist das verbreitetste dieser Verfahren. Die Gewichte des Basismodells werden eingefroren, und in die Schichten des Modells werden kleine trainierbare Matrizen eingefügt. Gegenüber dem vollen Fine-Tuning von GPT-3 mit 175 Milliarden Parametern senkt LoRA laut der Originalarbeit die Zahl der trainierbaren Parameter um das 10.000-Fache und den Bedarf an GPU-Speicher um das Dreifache, ohne zusätzliche Verzögerung bei der Ausführung (Hu et al., 2021).

QLoRA verbindet LoRA mit [Quantisierung](/glossar/quantisierung/): Das eingefrorene Basismodell wird auf 4 Bit reduziert, trainiert werden weiterhin nur die Adapter. Damit ließ sich ein Modell mit 65 Milliarden Parametern auf einer einzelnen GPU mit 48 GB Speicher feinabstimmen (Dettmers et al., 2023).

| Verfahren | Was trainiert wird | Ergebnis | Aufwand |
| --- | --- | --- | --- |
| Volles Fine-Tuning | Alle Gewichte | Vollständige Modellkopie | Hoch |
| LoRA | Kleine Zusatzmatrizen | Adapter neben dem Basismodell | Niedrig |
| QLoRA | Zusatzmatrizen auf 4-Bit-Basismodell | Adapter | Sehr niedrig |

Ein Adapter hat einen praktischen Vorteil: Er ist klein, lässt sich versionieren und gegen einen anderen tauschen, während das Basismodell dasselbe bleibt.

## Wann Fine-Tuning, wann RAG, wann ein besserer Prompt?

| Ziel | Passendes Mittel | Begründung |
| --- | --- | --- |
| Festes Ausgabeformat | Zuerst [Structured Output](/glossar/structured-output/) | Ein Schema erzwingt das Format ohne Training |
| Aktuelles oder wechselndes Wissen | [RAG](/glossar/rag/) | Die Quelle bleibt austauschbar und zitierbar |
| Eigener Ton oder Stil | Prompt mit Beispielen, danach Fine-Tuning | Beispiele im Prompt genügen oft |
| Enge Spezialaufgabe mit kleinem Modell | Fine-Tuning | Ein kleines Modell erreicht bei einer Aufgabe die Qualität eines großen |
| Betrieb auf eigener Hardware | Fine-Tuning eines offenen Modells | Kleines Modell, lokal ausführbar |

Die Reihenfolge der Versuche ergibt sich aus dem Aufwand: erst der Prompt, dann Abruf von Wissen, zuletzt Training. Fine-Tuning ist der teuerste der drei Wege, weil Trainingsdaten gesammelt, geprüft und bei jeder Änderung der Aufgabe neu erstellt werden müssen.

## Was hat sich 2026 geändert?

OpenAI hat das Fine-Tuning zur Selbstbedienung schrittweise beendet. Seit dem 7. Mai 2026 konnten Organisationen ohne frühere Trainingsläufe keine neuen mehr starten, am 15. Dezember 2026 wurden die API und der Bereich im Dashboard abgeschaltet. Bestehende feinabgestimmte Modelle bleiben nutzbar, bis ihre Basismodelle abgeschaltet werden (OpenAI, Deprecations; OpenAI, Model optimization).

Für die Praxis verschiebt das den Schwerpunkt. Fine-Tuning findet Ende 2026 vor allem bei offenen Modellen statt, die sich lokal oder auf eigener Infrastruktur betreiben lassen. Dort gehört es zusammen mit Quantisierung zum Handwerkszeug für [lokale LLMs](/glossar/lokales-llm/).

## Welche Fehler sind typisch?

**Am Trainingssatz messen.** Ein Modell, das die Trainingsbeispiele gesehen hat, schneidet darauf gut ab. Aussagekräftig ist nur ein Testsatz, der im Training nicht vorkam. In der Belegprobe steht als Grenze ausdrücklich dabei, dass das Spezialmodell auf Belegen desselben Generators trainiert wurde und echte Eingangspost nicht gemessen ist.

**Wissen eintrainieren.** Preise, Ansprechpartner und Richtlinien ändern sich. Was im Modell steckt, lässt sich nicht korrigieren, ohne neu zu trainieren.

**Das Modell für die ganze Lösung halten.** Auch ein sehr gutes Spezialmodell braucht Prüfungen um sich herum. Was ein Modell kann, zeigt ein eigener [Eval](/glossar/llm-evaluation/) und kein [Benchmark](/glossar/ki-benchmark/) des Herstellers.
