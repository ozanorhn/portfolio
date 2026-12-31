---
{
  "status": "veroeffentlicht",
  "begriff": "Prompt Caching",
  "h1": "Prompt Caching: Definition, Funktionsweise und Kosten",
  "thema": "ki_grundlagen",
  "alternativeNamen": [
    "Prompt-Cache",
    "Context Caching",
    "Kontext-Caching"
  ],
  "kurzdefinition": "Prompt Caching ist ein Verfahren, bei dem der Anbieter eines Sprachmodells den unveränderten Anfang eines Prompts zwischenspeichert und bei der nächsten Anfrage wiederverwendet. Wiederverwendete Tokens kosten nur einen Bruchteil und werden schneller verarbeitet.",
  "seoTitel": "Prompt Caching: Funktionsweise, Kosten, Fehler",
  "seoBeschreibung": "Was ist Prompt Caching? Wie der Präfix-Cache bei Anthropic, OpenAI und Google funktioniert, was Schreiben und Lesen kostet und was den Cache ungültig macht.",
  "erstveroeffentlicht": "2026-12-31T12:00:00Z",
  "steckbriefAussagen": [
    "Prompt Caching speichert den Anfang eines Prompts beim Anbieter, damit gleichbleibende Teile wie System-Prompt und Werkzeugdefinitionen nicht bei jeder Anfrage neu verarbeitet werden.",
    "Der Cache greift nur, wenn der Anfang der Anfrage exakt übereinstimmt; eine Änderung weiter vorn macht alles dahinter ungültig.",
    "Gelesene Cache-Tokens kosten bei Anthropic und OpenAI ein Zehntel des normalen Eingabepreises, das Schreiben in den Cache kostet einen Aufschlag.",
    "Agenten profitieren am stärksten, weil jede Runde den gesamten bisherigen Verlauf erneut sendet.",
    "Zeitstempel im System-Prompt, umsortierte Werkzeuge und gewechselte Denk-Einstellungen sind die häufigsten Ursachen für einen unbemerkt wirkungslosen Cache."
  ],
  "steckbriefFakten": [
    {
      "label": "Anthropic: Cache lesen",
      "wert": "0,1-facher Eingabepreis, Ausnahmen je Modell (Anthropic, Stand: Dezember 2026)"
    },
    {
      "label": "Anthropic: Cache schreiben",
      "wert": "1,25-fach bei 5 Minuten, 2-fach bei 1 Stunde Lebensdauer (Anthropic, Stand: Dezember 2026)"
    },
    {
      "label": "OpenAI ab GPT-5.6: Lebensdauer",
      "wert": "30 Minuten Standard, 12 Stunden wählbar (OpenAI, Stand: Dezember 2026)"
    },
    {
      "label": "OpenAI ab GPT-5.6: kleinster Präfix",
      "wert": "1.024 Eingabe-Tokens (OpenAI, Stand: Dezember 2026)"
    },
    {
      "label": "Gemini 4: Untergrenze für implizites Caching",
      "wert": "4.096 Eingabe-Tokens (Google, Stand: Dezember 2026)"
    }
  ],
  "verwandteBegriffe": [
    "token",
    "kontextfenster",
    "system-prompt",
    "kontext-engineering",
    "ki-agent",
    "contextual-retrieval",
    "llm-observability",
    "tool-calling"
  ],
  "verwandteArtikel": [
    "ki-agenten-evaluation-metriken-finops-observability"
  ],
  "verwandteProjekte": [],
  "quellen": [
    {
      "titel": "Claude Platform Docs: Prompt caching",
      "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "OpenAI API Docs: Prompt caching",
      "url": "https://developers.openai.com/api/docs/guides/prompt-caching",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "OpenAI (2026): Better prompt caching for GPT-6",
      "url": "https://www.openai.com/blog/better-prompt-caching-for-gpt-6",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Google AI for Developers: Context caching",
      "url": "https://ai.google.dev/gemini-api/docs/caching",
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
      "frage": "Was ist Prompt Caching?",
      "antwort": "Prompt Caching ist ein Verfahren, bei dem der Anbieter eines Sprachmodells den gleichbleibenden Anfang eines Prompts zwischenspeichert. Kommt die nächste Anfrage mit demselben Anfang, muss das Modell diesen Teil nicht noch einmal verarbeiten. Das senkt die Kosten für diese Tokens deutlich und verkürzt die Antwortzeit."
    },
    {
      "frage": "Wie viel spart Prompt Caching?",
      "antwort": "Das hängt davon ab, wie groß der wiederholte Anteil ist. Bei Anthropic kosten gelesene Cache-Tokens ein Zehntel des normalen Eingabepreises, das Schreiben in den Cache kostet mit 5 Minuten Lebensdauer das 1,25-Fache (Anthropic, Stand: Dezember 2026). OpenAI nennt Rabatte von bis zu 90 Prozent auf gecachte Eingabe-Tokens (OpenAI, Dezember 2026). Wer Prompts nur einmal sendet, zahlt den Aufschlag ohne Gegenwert."
    },
    {
      "frage": "Warum greift mein Prompt Cache nicht?",
      "antwort": "Meist hat sich etwas am Anfang des Prompts geändert. Der Cache vergleicht die Anfrage von vorn; ab der ersten Abweichung wird alles neu verarbeitet. Typische Ursachen sind ein Zeitstempel oder eine Sitzungsnummer im System-Prompt, eine geänderte Reihenfolge der Werkzeuge oder ein Prompt unterhalb der Mindestgröße. Auch eine abgelaufene Lebensdauer führt zu einem Fehlgriff."
    },
    {
      "frage": "Ist Prompt Caching dasselbe wie das Speichern von Antworten?",
      "antwort": "Nein. Prompt Caching speichert die verarbeitete Eingabe, die Antwort wird jedes Mal neu erzeugt. Zwei Anfragen mit demselben gecachten Anfang können deshalb unterschiedliche Antworten liefern. Ein Antwort-Cache, der bei gleicher Frage die alte Antwort zurückgibt, ist eine eigene Technik in der Anwendung und hat mit dem Cache des Modellanbieters nichts zu tun."
    },
    {
      "frage": "Werden gecachte Prompts dauerhaft gespeichert?",
      "antwort": "Bei Anthropic nicht: Laut Dokumentation liegen die Cache-Einträge nur im Arbeitsspeicher, werden nicht dauerhaft gespeichert und nach Ablauf der Lebensdauer von 5 Minuten oder 1 Stunde zeitnah gelöscht (Anthropic, Stand: Dezember 2026). Bei anderen Anbietern gelten deren eigene Angaben; für vertrauliche Daten sollte die jeweilige Dokumentation geprüft werden."
    }
  ]
}
---

## Beispiel aus der Praxis

Ein Agent, der Bestell-Mails bearbeitet, sendet bei jeder Runde dasselbe Paket ans Modell: die Arbeitsanweisung, die Beschreibungen seiner Werkzeuge und den bisherigen Verlauf. Braucht er für eine Mail sechs Runden, hat er die Anweisung und die Werkzeuge sechsmal bezahlt. Bei neun Werkzeugen mit ausführlichen Beschreibungen ist das schnell der größte Posten der Rechnung.

Mit Prompt Caching wird dieser feste Teil beim ersten Aufruf in den Cache geschrieben und in den folgenden Runden nur noch gelesen. Der Aufbau des Prompts entscheidet, ob das klappt: fester Teil nach vorn, alles Veränderliche nach hinten.

Die Preise in diesem Eintrag gelten für Cloud-APIs. Der [Auftragsagent](/projekte/auftragsagent-ki-agent-erp-fehlaktionen/) hat genau so einen Aufbau aus neun Werkzeugen und mehreren Runden je Mail, läuft aber mit lokalen Modellen über Ollama; dort fällt keine Rechnung pro Token an.

## Wie funktioniert Prompt Caching?

Ein Sprachmodell verarbeitet einen Prompt von vorn nach hinten. Der Anbieter kann den Zwischenstand nach einem Abschnitt speichern und bei der nächsten Anfrage dort weitermachen, sofern der Anfang exakt gleich ist. Gespeichert wird also ein Präfix.

Bei Anthropic umfasst dieser Präfix die Werkzeuge, den [System-Prompt](/glossar/system-prompt/) und die Nachrichten, in dieser Reihenfolge, bis zu einer markierten Stelle (Anthropic, Stand: Dezember 2026). Daraus folgt die wichtigste Regel: Eine Änderung an den Werkzeugdefinitionen macht den gesamten Cache ungültig, eine Änderung an der letzten Nachricht nichts davon.

Es gibt zwei Betriebsarten. Beim automatischen Caching setzt der Anbieter die Speicherpunkte selbst. Bei expliziten Haltepunkten markiert die Anwendung, bis wohin gecacht werden soll. Anthropic erlaubt bis zu vier solcher Punkte, etwa je einen hinter Werkzeugen, festen Anweisungen und einem Dokumentenblock (Anthropic, Stand: Dezember 2026). OpenAI hat explizite Haltepunkte mit den Modellen ab GPT-5.6 eingeführt (OpenAI, Stand: Dezember 2026).

Jeder Cache-Eintrag hat eine Lebensdauer. Wird er in dieser Zeit gelesen, beginnt sie bei Anthropic von vorn (Anthropic, Stand: Dezember 2026).

## Was kostet Prompt Caching?

Abgerechnet werden drei Sorten von Eingabe-Tokens: normal verarbeitete, in den Cache geschriebene und aus dem Cache gelesene. Die Preise sind Vielfache des normalen Eingabepreises.

| Anbieter | Cache schreiben | Cache lesen | Lebensdauer |
| --- | --- | --- | --- |
| Anthropic | 1,25-fach (5 Minuten), 2-fach (1 Stunde) | 0,1-fach, Ausnahmen je Modell | 5 Minuten oder 1 Stunde |
| OpenAI, GPT-5.6 und neuer | 1,25-fach (30 Minuten), 2,5-fach (12 Stunden) | 0,1-fach, bei mehreren GPT-6-Modellen 0,05-fach | 30 Minuten oder 12 Stunden |
| Google, Gemini 4 | ab 12. Januar 2027: 1,25-fach | 0,05-fach | ab 12. Januar 2027: mindestens 5 Minuten |

Quellen: Dokumentation von Anthropic, OpenAI und Google, jeweils Stand Dezember 2026. Die Werte ändern sich häufig; maßgeblich ist die Preisseite des Anbieters.

Die Tabelle zeigt eine Entwicklung des Jahres 2026: Das Schreiben in den Cache kostet inzwischen bei allen dreien einen Aufschlag oder wird ihn bald kosten. Google kündigt für Gemini 4 an, dass das Schreiben in den Cache ab dem 12. Januar 2027 das 1,25-Fache kostet (Google, Stand: Dezember 2026). Caching ist damit keine reine Ersparnis mehr. Es lohnt sich, wenn ein Präfix mehr als einmal gelesen wird.

## Was macht den Cache ungültig?

| Änderung | Wirkung | Abhilfe |
| --- | --- | --- |
| Werkzeugdefinition geändert, ergänzt oder umsortiert | Gesamter Cache ungültig | Werkzeugliste fest und in gleicher Reihenfolge halten |
| Zeitstempel, UUID oder Sitzungsnummer im System-Prompt | System-Prompt und alle Nachrichten ungültig | Veränderliche Angaben in die letzte Nachricht legen |
| Denk-Einstellung mitten in der Sitzung gewechselt | Je nach Anbieter und Modell Nachrichten oder mehr | Eine Einstellung je Sitzung |
| Bild hinzugefügt oder entfernt | Nachrichten ungültig | Bilder ans Ende oder konstant halten |
| Prompt unter der Mindestgröße | Es wird gar nicht gecacht | Kurze Prompts brauchen keinen Cache |

Die Zeilen fassen die Dokumentation von Anthropic und Google zusammen (Stand: Dezember 2026). Google nennt für Gemini 4 den Wechsel der Denk-Stufe als eine der Ursachen für einen verlorenen Cache. OpenAI erlaubt bei GPT-6-Modellen dagegen, den Denkaufwand zwischen zwei Antworten zu ändern, ohne den Cache zu verlieren (OpenAI, Dezember 2026). Solche Details unterscheiden sich je Anbieter und Modell.

Für [MCP](/glossar/mcp-model-context-protocol/)-Clients beschreibt die MCP-Dokumentation dieselbe Falle: Wer mitten im Gespräch Werkzeugdefinitionen ergänzt oder entfernt, verliert den Cache, und der Fehlgriff kann mehr Tokens kosten als die entfernten Definitionen gespart haben. Empfohlen wird, neu entdeckte Werkzeuge hinter dem Haltepunkt anzuhängen (MCP, Client Best Practices).

## Wann lohnt sich Prompt Caching?

Es lohnt sich bei langen, gleichbleibenden Präfixen, die oft gelesen werden: Agentenschleifen, Chats mit langem Verlauf, Fragen an dasselbe Dokument, viele Anfragen mit derselben ausführlichen Anweisung. In [Contextual Retrieval](/glossar/contextual-retrieval/) macht Caching das Verfahren erst bezahlbar, weil für jeden Abschnitt dasselbe Dokument als Kontext mitgeschickt wird.

Es lohnt sich nicht bei einmaligen Prompts, bei sehr kurzen Prompts unter der Mindestgröße und wenn zwischen zwei Anfragen mehr Zeit vergeht als die Lebensdauer.

Prompt Caching ändert nichts am [Kontextfenster](/glossar/kontextfenster/). Gecachte Tokens belegen denselben Platz wie frisch verarbeitete. Wer den Kontext klein halten will, braucht [Kontext-Engineering](/glossar/kontext-engineering/); Caching macht einen großen Kontext billiger, kleiner macht es ihn nicht.

Ob der Cache wirkt, zeigen die Nutzungsdaten jeder Antwort mit getrennten Zahlen für geschriebene und gelesene Tokens. OpenAI bietet seit Dezember 2026 zusätzlich eine eigene Übersicht für Trefferquoten (OpenAI, Dezember 2026). In der [Observability](/glossar/llm-observability/) eines Agenten gehören diese beiden Zahlen in jeden Trace.
