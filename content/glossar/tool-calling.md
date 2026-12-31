---
{
  "status": "veroeffentlicht",
  "begriff": "Tool Calling",
  "h1": "Tool Calling: Wie Sprachmodelle Funktionen und APIs aufrufen",
  "thema": "agenten_mcp",
  "alternativeNamen": [
    "Function Calling",
    "Tool Use",
    "Werkzeugaufruf"
  ],
  "kurzdefinition": "Tool Calling ist die Fähigkeit eines Sprachmodells, statt einer Textantwort den Aufruf einer Funktion mit passenden Argumenten anzufordern, die dann die Anwendung ausführt und deren Ergebnis an das Modell zurückgeht.",
  "seoTitel": "Tool Calling (Function Calling): So rufen LLMs APIs auf",
  "seoBeschreibung": "Was ist Tool Calling? Wie Sprachmodelle Funktionen und APIs aufrufen: Ablauf, Tool-Definition, Strict Mode, Unterschied zu MCP und Structured Output.",
  "erstveroeffentlicht": "2026-12-10T09:00:00Z",
  "aktualisiert": "2026-12-10T09:00:00Z",
  "steckbriefAussagen": [
    "Beim Tool Calling fordert das Sprachmodell einen Funktionsaufruf an; ausgeführt wird er von der Anwendung, nicht vom Modell.",
    "Ein Tool wird über Name, Beschreibung und ein JSON-Schema für die Argumente definiert.",
    "Das Modell entscheidet anhand der Tool-Beschreibung, ob und welches Tool es aufruft.",
    "Mit Strict Mode halten die Argumente eines Tool-Aufrufs das Schema zuverlässig ein.",
    "MCP standardisiert, wie Tools bereitgestellt werden; Tool Calling ist der Mechanismus, mit dem das Modell sie nutzt."
  ],
  "steckbriefFakten": [
    {
      "label": "Andere Namen",
      "wert": "Function Calling (OpenAI), Tool Use (Anthropic)"
    },
    {
      "label": "Ablauf",
      "wert": "5 Schritte: Anfrage mit Tools, Tool-Aufruf, Ausführung, Ergebnis zurück, Antwort (OpenAI)"
    }
  ],
  "verwandteBegriffe": [
    "ki-agent",
    "mcp-model-context-protocol",
    "structured-output",
    "llm",
    "prompt-injection",
    "human-in-the-loop",
    "guardrails",
    "tool-poisoning"
  ],
  "verwandteArtikel": [
    "n8n-agents-vs-ai-agent-node",
    "mcp-server-mit-n8n-erstellen",
    "agentic-rag-mcp-architektur"
  ],
  "verwandteProjekte": [
    "grounding-page-generator",
    "pocket-ai-agent"
  ],
  "quellen": [
    {
      "titel": "Claude Docs: Tool use with Claude",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview",
      "abgerufen": "2026-12-10"
    },
    {
      "titel": "OpenAI API Docs: Function calling",
      "url": "https://developers.openai.com/api/docs/guides/function-calling",
      "abgerufen": "2026-12-10"
    }
  ],
  "faq": [
    {
      "frage": "Was ist Tool Calling?",
      "antwort": "Tool Calling ist die Fähigkeit eines Sprachmodells, den Aufruf einer Funktion anzufordern, etwa eine Wetterabfrage oder eine Datenbanksuche. Das Modell liefert dafür den Namen des Tools und die Argumente als JSON. Die Anwendung führt die Funktion aus und gibt das Ergebnis an das Modell zurück, das daraus seine Antwort formuliert."
    },
    {
      "frage": "Was ist der Unterschied zwischen Tool Calling und Function Calling?",
      "antwort": "Inhaltlich keiner: Beide Begriffe beschreiben denselben Mechanismus. OpenAI spricht vor allem von Function Calling, Anthropic von Tool Use. Anthropic schreibt selbst, dass Tool Use auch Function Calling genannt wird."
    },
    {
      "frage": "Führt das Sprachmodell das Tool selbst aus?",
      "antwort": "Bei selbst definierten Tools nein. Das Modell gibt nur an, welches Tool mit welchen Argumenten aufgerufen werden soll; den Code führt die Anwendung aus. Nur bei Server-Tools wie der Websuche eines Anbieters läuft die Ausführung auf dessen Infrastruktur."
    },
    {
      "frage": "Was ist der Unterschied zwischen Tool Calling und MCP?",
      "antwort": "Tool Calling ist der Mechanismus, mit dem ein Modell einen Funktionsaufruf anfordert. Das Model Context Protocol (MCP) ist ein offener Standard, über den Server ihre Tools einheitlich bereitstellen, sodass ein Client sie nicht für jedes Modell einzeln anbinden muss. Ein MCP-Tool wird vom Modell über Tool Calling genutzt."
    }
  ]
}
---

## Beispiel aus der Praxis

Im [Grounding Page Generator](/projekte/grounding-page-generator/) recherchiert ein Agent zuerst Fakten zu einer Entität. Dafür bekommt das Sprachmodell eine Web-Such-API als Tool. Es entscheidet selbst, wann es sucht und mit welcher Anfrage; die Suche ausführen und die Treffer zurückgeben übernimmt der Workflow in [n8n](/glossar/n8n/). Bevor aus den Ergebnissen eine Seite entsteht, prüft ein Mensch die recherchierten Felder.

Der [Pocket AI Agent](/projekte/pocket-ai-agent/) nutzt denselben Mechanismus per Sprache: Der Agent ruft Todoist, Notion und den Kalender über [MCP](/glossar/mcp-model-context-protocol/) auf. Für das Modell sind das Tools wie jedes andere, die Anbindung erfolgt über einen MCP-Server.

## Wie funktioniert Tool Calling?

OpenAI beschreibt den Ablauf in fünf Schritten (OpenAI, Function calling):

1. Die Anwendung schickt den Prompt zusammen mit den verfügbaren Tools an das Modell.
2. Das Modell antwortet mit einem Tool-Aufruf: Name des Tools und Argumente.
3. Die Anwendung führt den Code mit diesen Argumenten aus.
4. Sie schickt das Ergebnis in einer zweiten Anfrage an das Modell zurück.
5. Das Modell formuliert die Antwort oder fordert weitere Tool-Aufrufe an.

Bei Anthropic sieht das technisch so aus: Claude antwortet mit `stop_reason: "tool_use"` und einem oder mehreren `tool_use`-Blöcken, die Anwendung führt die Operation aus und sendet ein `tool_result` zurück (Anthropic, Tool use with Claude). Ein [KI-Agent](/glossar/ki-agent/) ist im Kern eine Schleife aus genau diesen Schritten, bis die Aufgabe erledigt ist.

## Wie wird ein Tool definiert?

Ein Tool besteht aus drei Teilen: einem Namen, einer Beschreibung und einem JSON-Schema für die Eingabe. OpenAI nennt die Felder `name`, `description` und `parameters`, dazu optional `strict` (OpenAI, Function calling). Anthropic nutzt `name`, `description` und `input_schema` (Anthropic, Tool use with Claude).

Die Beschreibung ist dabei mehr als Dokumentation. Anthropic hält fest, dass Claude anhand der Anfrage und der Tool-Beschreibung entscheidet, wann es ein Tool aufruft (Anthropic, Tool use with Claude). Eine unklare Beschreibung führt deshalb zu falschen oder fehlenden Aufrufen.

## Wann ruft das Modell ein Tool auf?

Standardmäßig entscheidet das Modell selbst. Mit `tool_choice` auf `auto` ruft Claude ein Tool auf, wenn die Anfrage zu dessen beschriebener Fähigkeit passt und die Antwort nicht schon im Kontext steht; bei stabilem Wissen, kreativen Aufgaben und Gesprächen antwortet es direkt (Anthropic, Tool use with Claude). Wer einen Aufruf erzwingen will, legt das über `tool_choice` fest, statt sich auf den Prompt zu verlassen.

Modelle können auch mehrere Tools in einer Antwort aufrufen. Bei Anthropic lässt sich das mit `disable_parallel_tool_use` auf einen Aufruf pro Runde begrenzen (Anthropic, Tool use with Claude).

## Was bringt der Strict Mode?

Ohne Strict Mode versucht das Modell, das Schema einzuhalten, garantiert ist es nicht. OpenAI beschreibt, dass `strict: true` dafür sorgt, dass Tool-Aufrufe das Schema zuverlässig einhalten statt nach bestem Bemühen, und empfiehlt, den Modus immer zu aktivieren. Technisch nutzt er dieselbe Grundlage wie [Structured Output](/glossar/structured-output/) und verlangt unter anderem `additionalProperties: false` (OpenAI, Function calling). Anthropic bietet mit `strict: true` in der Tool-Definition dasselbe (Anthropic, Tool use with Claude).

## Client-Tools und Server-Tools: Was ist der Unterschied?

| Merkmal | Client-Tool | Server-Tool |
| --- | --- | --- |
| Wo läuft der Code? | In der eigenen Anwendung | Beim Modellanbieter |
| Beispiele | Eigene API, Datenbank, CRM | Websuche, Code-Ausführung des Anbieters |
| Wer liefert das Ergebnis? | Die Anwendung per Tool-Ergebnis | Der Anbieter direkt in der Antwort |

Diese Unterscheidung nutzt Anthropic (Anthropic, Tool use with Claude). OpenAI spricht bei den Anbieter-Tools von Built-in Tools, darunter Websuche, Code-Ausführung und die Anbindung von MCP-Servern (OpenAI, Function calling).

## Tool Calling, MCP und Structured Output: Wie hängt das zusammen?

- **Tool Calling** ist der Mechanismus: Das Modell fordert einen Funktionsaufruf an.
- **[MCP](/glossar/mcp-model-context-protocol/)** standardisiert, wie Tools bereitgestellt werden, damit ein Server mit vielen Clients funktioniert. Wie man einen eigenen MCP-Server baut, zeigt der Artikel [MCP-Server mit n8n erstellen](/blog/mcp-server-mit-n8n-erstellen/).
- **[Structured Output](/glossar/structured-output/)** legt das Format der Antwort fest, wenn kein Tool aufgerufen werden soll.

## Welche Risiken hat Tool Calling?

Jedes Tool erweitert, was ein Modell bewirken kann. Liest ein Agent Inhalte von außen, etwa Webseiten oder E-Mails, können darin versteckte Anweisungen stehen, die zu unerwünschten Tool-Aufrufen führen; das ist [Prompt Injection](/glossar/prompt-injection/). Tools sollten deshalb nur die nötigen Rechte haben, Argumente vor der Ausführung geprüft werden ([Guardrails](/glossar/guardrails/)) und Aufrufe mit Folgen, etwa Zahlungen oder Löschungen, eine Freigabe per [Human-in-the-Loop](/glossar/human-in-the-loop/) brauchen.
