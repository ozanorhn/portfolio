---
{
  "status": "veroeffentlicht",
  "begriff": "Agenten-Gedächtnis (Agent Memory)",
  "h1": "Agenten-Gedächtnis (Agent Memory): Definition, Aufbau und Risiken",
  "thema": "agenten_mcp",
  "alternativeNamen": [
    "Agent Memory",
    "Memory",
    "Langzeitgedächtnis für KI-Agenten",
    "Agentic Memory"
  ],
  "kurzdefinition": "Agenten-Gedächtnis ist Wissen aus früheren Sitzungen, das ein KI-Agent außerhalb seines Kontextfensters speichert und später wieder einliest. Ein Sprachmodell selbst behält zwischen zwei Sitzungen nichts.",
  "seoTitel": "Agenten-Gedächtnis (Agent Memory): Aufbau, Risiken",
  "seoBeschreibung": "Was ist Agent Memory? Wie KI-Agenten Wissen über Sitzungen hinweg speichern, der Unterschied zu RAG und Kontextfenster und die Risiken veralteter Einträge.",
  "erstveroeffentlicht": "2026-12-31T12:00:00Z",
  "steckbriefAussagen": [
    "Agenten-Gedächtnis ist gespeicherter Text aus früherer Arbeit, den der Agent zu Beginn oder während einer Sitzung wieder in seinen Kontext lädt.",
    "Das Sprachmodell lernt dabei nichts dazu; das Gedächtnis liegt in Dateien oder einer Datenbank, die der Harness verwaltet.",
    "Anthropic beschreibt vier Ebenen: Protokolle, Notizen, verdichtete Darstellungen und fest geladenen Kontext.",
    "Die schwierigste Frage ist, was gespeichert wird; zu viel Gedächtnis verschlechtert die Arbeit ebenso wie zu wenig.",
    "Ein Eintrag im Gedächtnis kann veraltet, falsch oder von außen eingeschleust sein und wird trotzdem wie eigenes Wissen behandelt."
  ],
  "steckbriefFakten": [
    {
      "label": "Ebenen",
      "wert": "Transcripts, Memory Notes, Memory Representations, Injected Context (Anthropic, November 2026)"
    },
    {
      "label": "Speicherort beim Memory Tool von Claude",
      "wert": "in der eigenen Anwendung, Verzeichnis /memories (Anthropic, Stand: Dezember 2026)"
    },
    {
      "label": "Bekannte Fehlerbilder",
      "wert": "gesättigt, veraltet, vergiftet (Springer, Dezember 2026)"
    }
  ],
  "verwandteBegriffe": [
    "kontext-engineering",
    "kontextfenster",
    "rag",
    "ki-agent",
    "agent-harness",
    "prompt-injection",
    "vektordatenbank",
    "subagent"
  ],
  "verwandteArtikel": [
    "company-brain-aufbauen-rag-architektur",
    "rag-berechtigungsmanagement-company-brain"
  ],
  "verwandteProjekte": [
    "seo-agent-multi-agent-system",
    "wissensbasis-rag-mcp"
  ],
  "quellen": [
    {
      "titel": "Anthropic (2026): The components of agent memory",
      "url": "https://www.anthropic.com/research/components-of-agent-memory",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Claude Platform Docs: Memory tool",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Anthropic Engineering (2025): Effective context engineering for AI agents",
      "url": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "LangChain (2026): New context engineering challenges in late 2026",
      "url": "https://www.langchain.com/blog/context-engineering-challenges-late-2026",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Springer, Philosophy & Technology (2026): Towards Portable Specification of the Agent Harness",
      "url": "https://link.springer.com/article/10.1007/s13347-026-01248-5",
      "abgerufen": "2026-12-31"
    }
  ],
  "faq": [
    {
      "frage": "Was ist Agent Memory?",
      "antwort": "Agent Memory, auf Deutsch Agenten-Gedächtnis, ist Wissen aus früheren Sitzungen, das ein KI-Agent dauerhaft speichert und später wieder liest. Das können Notizen zu einem Projekt sein, Vorlieben eines Nutzers oder Erkenntnisse aus einem Fehler. Technisch ist es Text in Dateien oder einer Datenbank, der bei Bedarf ins Kontextfenster geladen wird."
    },
    {
      "frage": "Lernt das Sprachmodell durch das Gedächtnis dazu?",
      "antwort": "Nein. Die Gewichte des Modells bleiben unverändert. Das Gedächtnis ist Text, den der Agent zu Beginn oder während einer Sitzung wieder vorgelegt bekommt. Löscht man die Dateien, ist das Wissen weg. Wer das Modell selbst verändern will, braucht Fine-Tuning."
    },
    {
      "frage": "Was ist der Unterschied zwischen Agent Memory und RAG?",
      "antwort": "RAG ruft Wissen aus Dokumenten ab, die jemand bereitgestellt hat, etwa Handbücher oder Verträge. Agent Memory ist Wissen, das der Agent selbst aus seiner Arbeit gewonnen und aufgeschrieben hat. Die Technik kann dieselbe sein, zum Beispiel eine Vektorsuche. Der Unterschied liegt in der Herkunft: Bei RAG pflegt ein Mensch die Quelle, beim Gedächtnis schreibt der Agent."
    },
    {
      "frage": "Welche Risiken hat ein Agenten-Gedächtnis?",
      "antwort": "Drei Risiken sind beschrieben: Das Gedächtnis wird zu voll und lenkt ab, Einträge veralten und werden weiter befolgt, oder ein Eintrag wurde eingeschleust (Springer, 2026). Der dritte Fall ist eine dauerhafte Form der Prompt Injection: Eine manipulierte Webseite bringt den Agenten dazu, eine falsche Regel zu notieren, die er in jeder späteren Sitzung wieder liest."
    },
    {
      "frage": "Wo werden die Erinnerungen gespeichert?",
      "antwort": "Das hängt vom System ab. Beim Memory Tool von Claude liegt der Speicher vollständig in der eigenen Anwendung: Das Modell fordert Lese- und Schreibvorgänge nur an, ausgeführt werden sie vom Code des Betreibers auf dessen Speicher (Anthropic, Stand: Dezember 2026). Andere Produkte speichern beim Anbieter. Für personenbezogene Daten ist das eine Frage, die vor dem Einsatz geklärt sein muss."
    }
  ]
}
---

## Beispiel aus der Praxis

Ozan Orhans [SEO-Agent](/projekte/seo-agent-multi-agent-system/) arbeitet nach Skills, die als Markdown-Dateien vorliegen. Wenn das Team eine Auswertung korrigiert, leitet der Agent daraus einen angepassten Skill ab. Die Korrektur steht danach in einer Datei, die jeder lesen und ändern kann, und gilt ab der nächsten Sitzung.

Das ist Gedächtnis in seiner einfachsten und kontrollierbarsten Form: lesbare Dateien statt eines undurchsichtigen Speichers. Ein falscher Eintrag fällt auf, weil er in einer Datei steht, die versioniert ist. Der Preis dafür ist Handarbeit: Jemand muss die Dateien pflegen.

Die [RAG-Wissensbasis](/projekte/wissensbasis-rag-mcp/) ist bewusst etwas anderes. Dort liegen Dokumente, die Menschen bereitgestellt haben, und der Agent ruft daraus ab. Er schreibt nicht hinein.

## Wie funktioniert Agenten-Gedächtnis?

Ein Sprachmodell hat kein Gedächtnis über das [Kontextfenster](/glossar/kontextfenster/) hinaus. Ist eine Sitzung beendet, ist alles weg. Gedächtnis entsteht erst dadurch, dass der [Harness](/glossar/agent-harness/) etwas speichert und später wieder vorlegt.

Anthropic definiert Agenten-Gedächtnis als Wissen aus Erfahrung, das zwischen Sitzungen erhalten bleibt und als Kontext gespeichert ist, den der Agent später lesen kann. Der Beitrag beschreibt vier Ebenen (Anthropic, November 2026):

| Ebene | Inhalt | Zugriff |
| --- | --- | --- |
| Protokolle | Vollständige Mitschnitte früherer Sitzungen | Durchsuchbar, selten vollständig geladen |
| Notizen | Einzelne festgehaltene Erkenntnisse | Bei Bedarf gelesen |
| Verdichtete Darstellungen | Geordnetes Wissen, etwa als Wiki | Nachgeschlagen |
| Fest geladener Kontext | Das Wenige, das in jeder Sitzung gebraucht wird | Immer im Fenster |

Zwischen den Ebenen wandert Wissen nach oben. Der Beitrag nennt einen Vorgang, der Notizen neu ordnet, korrigiert und Wichtiges in höhere Ebenen übernimmt, „Dreaming“ (Anthropic, November 2026).

Ein konkretes Beispiel für die technische Seite ist das Memory Tool von Claude. Das Modell prüft zu Beginn einer Aufgabe sein Verzeichnis `/memories`, schreibt während der Arbeit Dateien hinein und liest sie in späteren Gesprächen wieder. Das Werkzeug läuft auf der Seite der Anwendung: Claude fordert die Vorgänge an, der eigene Code führt sie aus (Anthropic, Stand: Dezember 2026).

## Was ist der Unterschied zwischen Gedächtnis, Kontextfenster und RAG?

| Merkmal | Kontextfenster | Agenten-Gedächtnis | RAG |
| --- | --- | --- | --- |
| Lebensdauer | Eine Sitzung | Über Sitzungen hinweg | Solange die Quelle besteht |
| Wer schreibt | Der laufende Verlauf | Der Agent | Menschen und Importprozesse |
| Typischer Inhalt | Aktuelle Aufgabe | Erfahrungen, Vorlieben, Zwischenstände | Dokumente, Datenbestände |
| Größtes Risiko | Läuft voll | Veraltet oder wird manipuliert | Findet den falschen Abschnitt |

Die Grenze zu [RAG](/glossar/rag/) verläuft bei der Herkunft. Technisch kann beides auf einer [Vektordatenbank](/glossar/vektordatenbank/) liegen. Beim Gedächtnis kommt eine Frage hinzu, die RAG nicht hat: Der Agent entscheidet selbst, was aufbewahrt wird.

Strukturierte Notizen sind außerdem eine der drei Techniken, die Anthropic für lange Aufgaben im [Kontext-Engineering](/glossar/kontext-engineering/) nennt: Der Agent schreibt den Stand in eine Datei und liest ihn nach einem Kontextwechsel wieder (Anthropic, 2025).

## Was ist am Gedächtnis schwierig?

LangChain beschreibt Gedächtnis Ende 2026 als zwei Teile: eine Datenstruktur und eine Schicht, die entscheidet, was hineinkommt. Der schwierige Teil sei der zweite (LangChain, 2026).

**Auswahl.** Merkt sich der Agent alles, findet er nichts mehr. Merkt er sich zu wenig, wiederholt er Fehler. Eine feste Regel dafür gibt es nicht.

**Geltungsbereich.** Eine Vorgabe aus einem Projekt kann im nächsten falsch sein. Notizen brauchen einen Rahmen: für wen, für welches Projekt, bis wann.

**Alterung.** Ein Eintrag war richtig, als er geschrieben wurde. Ob er noch stimmt, steht nicht dabei. Datum und Quelle an jedem Eintrag helfen, lösen das Problem aber nicht.

## Welche Risiken hat ein Agenten-Gedächtnis?

Eine Arbeit zur Spezifikation von Agent-Harnesses fasst die Fehlerbilder in drei Worten zusammen: Kontext und Gedächtnis können gesättigt, veraltet oder vergiftet sein (Springer, 2026).

Der dritte Fall verdient besondere Aufmerksamkeit. Liest ein Agent eine manipulierte Seite und notiert daraufhin eine falsche Regel, wirkt diese [Prompt Injection](/glossar/prompt-injection/) in jeder späteren Sitzung weiter. Der Angriff muss nur einmal gelingen.

Dazu kommen klassische Sicherheitsfragen. Die Dokumentation zum Memory Tool warnt vor Pfaden wie `/memories/../../secrets.env`, über die ein Aufruf Dateien außerhalb des Verzeichnisses erreichen könnte, und verlangt, jeden Pfad in jedem Befehl zu prüfen (Anthropic, Stand: Dezember 2026).

Schließlich enthält ein Gedächtnis oft personenbezogene Daten: Namen, Vorlieben, Gesprächsinhalte. Wer Zugriff auf den Speicher hat und wie Einträge gelöscht werden, muss geklärt sein, bevor ein Agent mit Gedächtnis in Betrieb geht. Für Wissensbestände in Unternehmen beschreibt der Artikel [RAG Berechtigungsmanagement](/blog/rag-berechtigungsmanagement-company-brain/) dieselbe Frage.
