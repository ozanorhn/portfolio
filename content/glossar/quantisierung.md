---
{
  "status": "veroeffentlicht",
  "begriff": "Quantisierung",
  "h1": "Quantisierung: Definition, GGUF-Stufen und Speicherbedarf",
  "thema": "ki_grundlagen",
  "alternativeNamen": [
    "Quantization",
    "Modellquantisierung",
    "GGUF-Quantisierung",
    "4-Bit-Quantisierung"
  ],
  "kurzdefinition": "Quantisierung ist ein Verfahren, das die Gewichte eines KI-Modells mit weniger Bits speichert, zum Beispiel mit 4 statt 16 Bit. Das Modell wird dadurch deutlich kleiner und läuft auf schwächerer Hardware, verliert aber etwas Genauigkeit.",
  "seoTitel": "Quantisierung von LLMs: GGUF, Q4_K_M und Speicher",
  "seoBeschreibung": "Was ist Quantisierung? Wie weniger Bits pro Gewicht ein Sprachmodell verkleinern, was Q4_K_M und Q8_0 bedeuten und wie viel Speicher ein Modell braucht.",
  "erstveroeffentlicht": "2026-12-31T12:00:00Z",
  "steckbriefAussagen": [
    "Quantisierung speichert jedes Gewicht eines Modells mit weniger Bits und verkleinert damit Datei und Speicherbedarf.",
    "Ein Modell mit 8 Milliarden Parametern braucht in 16 Bit rund 16 GB, in 4 Bit rund 4 bis 5 GB.",
    "Die Bezeichnung einer GGUF-Datei wie Q4_K_M nennt die Quantisierungsstufe; die Zahl steht grob für die Bits pro Gewicht.",
    "Weniger Bits kosten Genauigkeit; wie viel, hängt von Modell und Aufgabe ab und lässt sich nur an der eigenen Aufgabe messen.",
    "Quantisierung macht den Betrieb lokaler Modelle auf einem Laptop oder einer einzelnen Grafikkarte erst praktikabel."
  ],
  "steckbriefFakten": [
    {
      "label": "8-Milliarden-Parameter-Modell",
      "wert": "rund 16 GB in bf16, 8 GB in 8 Bit, 4 bis 5 GB in 4 Bit (Hugging Face)"
    },
    {
      "label": "Llama-3.1-8B als Q4_K_M",
      "wert": "4,89 Bits pro Gewicht, 4,58 GiB (llama.cpp)"
    },
    {
      "label": "Llama-3.1-8B als Q8_0",
      "wert": "8,50 Bits pro Gewicht, 7,95 GiB (llama.cpp)"
    },
    {
      "label": "Llama-3.1-8B in F16",
      "wert": "16,0 Bits pro Gewicht, 14,96 GiB (llama.cpp)"
    },
    {
      "label": "Dateiformat",
      "wert": "GGUF, aus dem Projekt llama.cpp (Hugging Face Hub)"
    }
  ],
  "verwandteBegriffe": [
    "lokales-llm",
    "llm",
    "fine-tuning",
    "token",
    "kontextfenster",
    "ki-benchmark",
    "llm-evaluation"
  ],
  "verwandteArtikel": [
    "claude-dsgvo-konform-unternehmen"
  ],
  "verwandteProjekte": [
    "belegprobe-ki-rechnungseingang-messen",
    "auftragsagent-ki-agent-erp-fehlaktionen"
  ],
  "quellen": [
    {
      "titel": "Hugging Face Transformers: Quantization Overview",
      "url": "https://huggingface.co/docs/transformers/main/en/quantization/overview",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Hugging Face Hub: GGUF",
      "url": "https://huggingface.co/docs/hub/gguf",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "llama.cpp: quantize (README)",
      "url": "https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Dettmers et al. (2023): QLoRA: Efficient Finetuning of Quantized LLMs",
      "url": "https://arxiv.org/abs/2305.14314",
      "abgerufen": "2026-12-31"
    }
  ],
  "faq": [
    {
      "frage": "Was ist Quantisierung bei KI-Modellen?",
      "antwort": "Quantisierung bedeutet, die Gewichte eines Modells mit weniger Bits zu speichern. Ein Sprachmodell besteht aus Milliarden von Zahlen. Üblicherweise belegt jede davon 16 Bit. Bei der Quantisierung werden daraus zum Beispiel 8 oder 4 Bit. Die Datei wird entsprechend kleiner, und das Modell passt in weniger Arbeitsspeicher."
    },
    {
      "frage": "Was bedeutet Q4_K_M?",
      "antwort": "Q4_K_M ist die Bezeichnung einer Quantisierungsstufe im GGUF-Format. Die 4 steht grob für die Bits pro Gewicht, die Buchstaben dahinter bezeichnen die Variante des Verfahrens. Die tatsächliche Größe liegt etwas über 4 Bit: Bei Llama-3.1-8B sind es 4,89 Bits pro Gewicht und 4,58 GiB (llama.cpp)."
    },
    {
      "frage": "Wie viel Qualität verliert ein Modell durch Quantisierung?",
      "antwort": "Das lässt sich nicht pauschal sagen. Quantisierung kostet etwas Genauigkeit (Hugging Face). Wie viel, hängt von Modell, Verfahren und Aufgabe ab. Eine verlässliche Antwort gibt nur ein Test an der eigenen Aufgabe mit derselben quantisierten Datei, die später im Betrieb läuft."
    },
    {
      "frage": "Wie viel Arbeitsspeicher braucht ein lokales LLM?",
      "antwort": "Als Faustregel gilt die Dateigröße des quantisierten Modells plus Platz für den Kontext. Ein Modell mit 8 Milliarden Parametern belegt in 4 Bit rund 4 bis 5 GB, in 8 Bit rund 8 GB und in 16 Bit rund 16 GB (Hugging Face)."
    },
    {
      "frage": "Was ist der Unterschied zwischen Quantisierung und Fine-Tuning?",
      "antwort": "Quantisierung verkleinert ein Modell, ohne ihm etwas Neues beizubringen. Fine-Tuning bringt ihm etwas bei, ohne es zu verkleinern. Beides wird oft kombiniert: QLoRA trainiert Adapter auf einem Modell, das auf 4 Bit quantisiert und eingefroren ist (Dettmers et al., 2023)."
    }
  ]
}
---

## Beispiel aus der Praxis

Die [Belegprobe](/projekte/belegprobe-ki-rechnungseingang-messen/) und der [Auftragsagent](/projekte/auftragsagent-ki-agent-erp-fehlaktionen/) laufen mit lokalen Modellen über Ollama. Die Belegprobe läuft auf einem Mac, kein Beleg verlässt den Rechner. Bei solchen Aufbauten entscheidet die Größe der Modelldatei, was überhaupt in den Speicher passt, und diese Größe hängt direkt an der Quantisierungsstufe.

Für jede Messung mit lokalen Modellen hat das eine Folge, die leicht übersehen wird. Die Zahlen gelten für genau die Datei, die gelaufen ist. Ein Wert aus einem Datenblatt des Originalmodells in voller Genauigkeit lässt sich nicht einfach auf eine quantisierte Fassung übertragen.

Deshalb gehört die Modellbezeichnung mit Stufe in jedes Messprotokoll. Wer später auf eine kleinere Stufe wechselt, um Speicher zu sparen, hat ein anderes Modell im Einsatz und sollte denselben Testsatz noch einmal laufen lassen.

## Wie funktioniert Quantisierung?

Ein Sprachmodell ist eine große Sammlung von Zahlen, den Gewichten. Im verbreiteten Format bf16 belegt jedes Gewicht 2 Byte. Quantisierung bildet diese Werte auf eine gröbere Skala ab, die mit weniger Bits auskommt (Hugging Face, Quantization Overview).

Der Vergleich mit einem Foto trifft es gut: Ein Bild mit weniger Farbstufen braucht weniger Speicher und sieht aus der Entfernung fast gleich aus. Erst bei starker Reduktion werden Abstufungen sichtbar.

Für ein Modell mit 8 Milliarden Parametern rechnet Hugging Face so:

| Genauigkeit | Speicherbedarf |
| --- | --- |
| 16 Bit (bf16) | rund 16 GB |
| 8 Bit | rund 8 GB |
| 4 Bit | rund 4 bis 5 GB |

Es gibt viele Verfahren; Hugging Face führt in der Bibliothek Transformers mehr als 20 (Hugging Face, Quantization Overview). Sie unterscheiden sich darin, ob beim Quantisieren Beispieldaten verwendet werden, ob alle Schichten gleich behandelt werden und für welche Hardware das Ergebnis gedacht ist.

## Was bedeuten die GGUF-Bezeichnungen?

GGUF ist das Dateiformat des Projekts llama.cpp und das Format, in dem die meisten lokal betriebenen Modelle vorliegen (Hugging Face Hub). Eine GGUF-Datei enthält das Modell bereits in einer bestimmten Quantisierungsstufe. Die Stufe steht im Dateinamen.

Die Werte für Llama-3.1-8B aus der Dokumentation von llama.cpp:

| Stufe | Bits pro Gewicht | Dateigröße |
| --- | --- | --- |
| Q3_K_M | 4,00 | 3,74 GiB |
| Q4_K_M | 4,89 | 4,58 GiB |
| Q5_K_M | 5,70 | 5,33 GiB |
| Q8_0 | 8,50 | 7,95 GiB |
| F16 | 16,0 | 14,96 GiB |

Die Tabelle zeigt, dass die Zahl im Namen nur ungefähr stimmt: Q4_K_M liegt bei 4,89 Bits, Q3_K_M bei 4,00. Ältere Stufen ohne K im Namen wie Q4_0 führt Hugging Face als Legacy (Hugging Face Hub).

llama.cpp bietet zwei weitere Stellschrauben. Mit `--imatrix` fließen Beispieldaten in die Quantisierung ein, damit wichtige Gewichte genauer erhalten bleiben. Mit `--target-bpw` lässt sich eine Zielgröße in Bits pro Gewicht vorgeben (llama.cpp).

## Wie wählt man die richtige Stufe?

Eine allgemeine Rangliste gibt es nicht, aber eine brauchbare Reihenfolge der Fragen.

1. **Passt es in den Speicher?** Dateigröße plus Platz für das [Kontextfenster](/glossar/kontextfenster/) muss in den Arbeitsspeicher oder den Speicher der Grafikkarte passen.
2. **Größeres Modell stark quantisiert oder kleineres Modell schwach?** Beide Wege belegen ähnlich viel Speicher. Welcher besser ist, hängt von der Aufgabe ab.
3. **Stimmt die Qualität an der eigenen Aufgabe?** Das klärt nur ein [Eval](/glossar/llm-evaluation/) mit denselben Testfällen für jede Stufe.

Der dritte Punkt ist der einzige, der eine belastbare Antwort liefert. Veröffentlichte [Benchmarks](/glossar/ki-benchmark/) beziehen sich oft auf das Originalmodell und nicht auf die quantisierte Datei.

## Was sind die Grenzen der Quantisierung?

**Genauigkeit.** Quantisierung kostet etwas Genauigkeit (Hugging Face, Quantization Overview). Bei strukturierten Aufgaben wie dem Auslesen von Feldern oder Werkzeugaufrufen fällt ein Fehler stärker ins Gewicht als bei freiem Text.

**Kein Ersatz für ein passendes Modell.** Ein zu kleines Modell wird durch höhere Genauigkeit der Gewichte nicht fähiger.

**Vergleichbarkeit.** Zwei Messungen desselben Modells in verschiedenen Stufen sind Messungen verschiedener Modelle.

Quantisierung ist die Voraussetzung dafür, dass ein [lokales LLM](/glossar/lokales-llm/) auf üblicher Hardware läuft. In Verbindung mit [Fine-Tuning](/glossar/fine-tuning/) entsteht daraus ein kleines Spezialmodell, das ohne Cloud auskommt. Wann der lokale Betrieb aus Datenschutzgründen sinnvoll ist und wann eine Cloud-API mit passenden Verträgen genügt, behandelt der Artikel [Claude DSGVO-konform einsetzen](/blog/claude-dsgvo-konform-unternehmen/).
