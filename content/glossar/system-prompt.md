---
{
  "status": "veroeffentlicht",
  "begriff": "System-Prompt",
  "h1": "System-Prompt: Was er ist, wie er wirkt und wo seine Grenzen liegen",
  "thema": "ki_grundlagen",
  "alternativeNamen": [
    "System Prompt",
    "Systemanweisung",
    "Developer Message",
    "Instructions"
  ],
  "kurzdefinition": "Ein System-Prompt ist die Anweisung, die der Entwickler einer KI-Anwendung dem Sprachmodell vor jeder Unterhaltung mitgibt, um Rolle, Ton, Regeln und Aufgabe festzulegen; er hat Vorrang vor den Nachrichten der Nutzer.",
  "seoTitel": "System-Prompt: Bedeutung, Beispiele und Grenzen",
  "seoBeschreibung": "Was ist ein System-Prompt? Wie Entwickler damit Rolle und Regeln eines Sprachmodells festlegen, wie er sich vom User-Prompt unterscheidet und wo er versagt.",
  "erstveroeffentlicht": "2026-12-10T09:00:00Z",
  "aktualisiert": "2026-12-10T09:00:00Z",
  "steckbriefAussagen": [
    "Der System-Prompt legt fest, wie sich ein Sprachmodell in einer Anwendung verhält: Rolle, Ton, Regeln und Aufgabe.",
    "Anweisungen im System-Prompt haben Vorrang vor den Nachrichten der Nutzer.",
    "Bei Anthropic wird er über den Parameter system übergeben, bei OpenAI über instructions oder eine developer-Nachricht.",
    "Ein System-Prompt ist kein Geheimnis und keine Sicherheitsgrenze; Zugangsdaten gehören nicht hinein.",
    "Regeln, die zwingend gelten müssen, gehören in Prüfungen außerhalb des Modells."
  ],
  "steckbriefFakten": [
    {
      "label": "Parameter",
      "wert": "system (Anthropic), instructions bzw. developer-Rolle (OpenAI)"
    },
    {
      "label": "Sicherheitsrisiko",
      "wert": "LLM07:2025 System Prompt Leakage (OWASP)"
    }
  ],
  "verwandteBegriffe": [
    "llm",
    "prompt-injection",
    "guardrails",
    "ki-agent",
    "kontextfenster",
    "tool-calling",
    "structured-output",
    "kontext-engineering"
  ],
  "verwandteArtikel": [
    "ki-agenten-sicherheit-tuev-bsi-studie",
    "n8n-agents-vs-ai-agent-node"
  ],
  "quellen": [
    {
      "titel": "Claude Docs: Prompting best practices",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/system-prompts",
      "abgerufen": "2026-12-10"
    },
    {
      "titel": "OpenAI API Docs: Text generation, Message roles and instruction following",
      "url": "https://developers.openai.com/api/docs/guides/text",
      "abgerufen": "2026-12-10"
    },
    {
      "titel": "OWASP Top 10 for LLM Applications: LLM07:2025 System Prompt Leakage",
      "url": "https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/",
      "abgerufen": "2026-12-10"
    }
  ],
  "faq": [
    {
      "frage": "Was ist ein System-Prompt?",
      "antwort": "Ein System-Prompt ist eine Anweisung an ein Sprachmodell, die der Entwickler einer Anwendung festlegt und die für die ganze Unterhaltung gilt. Er bestimmt zum Beispiel, welche Rolle das Modell einnimmt, in welchem Ton es antwortet und welche Regeln es beachten soll. Nutzer sehen ihn in der Regel nicht."
    },
    {
      "frage": "Was ist der Unterschied zwischen System-Prompt und User-Prompt?",
      "antwort": "Der System-Prompt kommt vom Entwickler und legt die Regeln fest, der User-Prompt ist die Eingabe der Person, die die Anwendung nutzt. Anweisungen im System-Prompt haben Vorrang. OpenAI vergleicht das mit einer Funktion und ihren Argumenten: Der System-Prompt ist die Funktion, die Nutzereingabe sind die Argumente."
    },
    {
      "frage": "Kann man einen System-Prompt geheim halten?",
      "antwort": "Nicht zuverlässig. OWASP hält fest, dass ein System-Prompt nicht als Geheimnis gelten und nicht als Sicherheitsmaßnahme dienen sollte. Zugangsdaten, Verbindungsdaten oder interne Berechtigungsregeln gehören deshalb nicht hinein, sondern in Systeme, auf die das Modell keinen direkten Zugriff hat."
    }
  ]
}
---

## Beispiel aus der Praxis

Ein Support-Assistent für ein Softwareprodukt soll nur Fragen zum Produkt beantworten, sachlich bleiben und bei Vertragsfragen an das Team verweisen. Genau das steht im System-Prompt. Die Fragen der Kunden kommen als Nutzernachrichten dazu.

Was nicht in den System-Prompt gehört: der API-Schlüssel für das Ticketsystem oder die Regel „Gutschriften nur bis 50 Euro“. Das Schlüsselmanagement übernimmt die Anwendung, und die Obergrenze prüft der Code, bevor eine Gutschrift gebucht wird. Ein Modell kann eine Regel im Prompt übergehen, der Code nicht.

## Wie funktioniert ein System-Prompt?

Bei jeder Anfrage an das Modell schickt die Anwendung den System-Prompt mit. Er steht vor dem Gesprächsverlauf und belegt damit bei jeder Anfrage Platz im [Kontextfenster](/glossar/kontextfenster/).

Wie er übergeben wird, unterscheidet sich je Anbieter:

| Anbieter | Übergabe | Hinweis |
| --- | --- | --- |
| Anthropic | Parameter `system` | Gilt für die gesamte Anfrage (Anthropic, Prompting best practices) |
| OpenAI | Parameter `instructions` | Für einzelne Anfragen (OpenAI, Text generation) |
| OpenAI | Erste Nachricht mit der Rolle `developer` | Bleibt über mehrere Runden im Gespräch (OpenAI, Text generation) |

OpenAI beschreibt die Rangfolge ausdrücklich: Anweisungen in `instructions` haben Vorrang vor den Nutzernachrichten, `developer`-Nachrichten werden vor `user`-Nachrichten priorisiert (OpenAI, Text generation).

## Was gehört in einen System-Prompt?

- **Rolle:** Wer ist das Modell in dieser Anwendung? Anthropic schreibt, dass schon ein einzelner Satz zur Rolle Verhalten und Ton spürbar fokussiert (Anthropic, Prompting best practices).
- **Aufgabe und Grenzen:** Wofür ist die Anwendung da, was soll sie ablehnen oder weiterleiten?
- **Ton und Format:** Sprache, Länge, Anrede, Aufbau der Antworten. Wo ein festes Format nötig ist, ist [Structured Output](/glossar/structured-output/) zuverlässiger als eine Bitte im Prompt.
- **Werkzeuge:** Wann welches Tool genutzt werden soll, wenn das Modell per [Tool Calling](/glossar/tool-calling/) Funktionen aufrufen kann.

Anthropic rät außerdem zu normaler Sprache statt Großbuchstaben und Drohungen: Neuere Modelle reagieren stärker auf den System-Prompt, und Formulierungen wie „CRITICAL: You MUST …“ können dazu führen, dass ein Tool zu oft genutzt wird (Anthropic, Prompting best practices).

## System-Prompt und User-Prompt: Was ist der Unterschied?

| Merkmal | System-Prompt | User-Prompt |
| --- | --- | --- |
| Wer schreibt ihn? | Entwickler der Anwendung | Person, die die Anwendung nutzt |
| Gilt für | Die ganze Unterhaltung | Die einzelne Nachricht |
| Rang | Höher | Niedriger |
| Inhalt | Regeln, Rolle, Logik | Frage, Auftrag, Daten |

OpenAI fasst das in einem Bild zusammen: Die Entwickler-Nachricht ist wie eine Funktionsdefinition, die Nutzernachricht wie die Argumente, die man der Funktion übergibt (OpenAI, Text generation).

## Wo liegen die Grenzen eines System-Prompts?

Ein System-Prompt ist keine Sicherheitsgrenze. OWASP führt das Risiko als LLM07:2025 System Prompt Leakage und hält fest, dass ein System-Prompt weder als Geheimnis noch als Sicherheitsmaßnahme gelten sollte (OWASP, 2025). Selbst wenn der Wortlaut nicht durchsickert, können Angreifer viele Regeln durch Ausprobieren ableiten (OWASP, 2025).

Daraus folgen drei Regeln:

1. **Keine Geheimnisse hinein.** API-Schlüssel, Zugangsdaten, Datenbanknamen und Berechtigungsstrukturen gehören in Systeme, auf die das Modell keinen direkten Zugriff hat (OWASP, 2025).
2. **Keine zwingenden Kontrollen an das Modell delegieren.** Berechtigungen, Limits und Freigaben müssen deterministisch und nachvollziehbar außerhalb des Modells geprüft werden (OWASP, 2025), etwa durch [Guardrails](/glossar/guardrails/) oder eine Freigabe per [Human-in-the-Loop](/glossar/human-in-the-loop/).
3. **Mit Angriffen rechnen.** Per [Prompt Injection](/glossar/prompt-injection/) können Eingaben oder gelesene Inhalte versuchen, die Anweisungen im System-Prompt auszuhebeln (OWASP, 2025).

Wie Studien von TÜV und BSI die Sicherheit von KI-Agenten bewerten, beschreibt der Artikel [KI-Agenten-Sicherheit](/blog/ki-agenten-sicherheit-tuev-bsi-studie/).
