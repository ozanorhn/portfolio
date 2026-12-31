---
{
  "status": "veroeffentlicht",
  "begriff": "Agent Skills",
  "h1": "Agent Skills: Definition, Aufbau und Unterschied zu MCP",
  "thema": "agenten_mcp",
  "alternativeNamen": [
    "Skills",
    "SKILL.md",
    "Claude Skills",
    "Agenten-Skills"
  ],
  "kurzdefinition": "Agent Skills sind Ordner mit einer Datei SKILL.md und optionalen Skripten und Unterlagen, die einem KI-Agenten beibringen, wie er eine bestimmte Aufgabe erledigt. Der Agent lädt einen Skill erst, wenn die Aufgabe dazu passt.",
  "seoTitel": "Agent Skills: Aufbau von SKILL.md und Abgrenzung MCP",
  "seoBeschreibung": "Was sind Agent Skills? Aufbau eines Skill-Ordners, schrittweises Laden, der offene Standard bei der Agentic AI Foundation und der Unterschied zu MCP.",
  "erstveroeffentlicht": "2026-12-31T12:00:00Z",
  "steckbriefAussagen": [
    "Ein Agent Skill ist ein Ordner mit einer Datei SKILL.md, die Name, Beschreibung und Arbeitsanweisungen enthält, dazu optional Skripte, Referenzen und Vorlagen.",
    "Beim Start liest der Agent nur Name und Beschreibung aller Skills; die vollständige Anweisung lädt er erst, wenn eine Aufgabe dazu passt.",
    "Skills beschreiben, wie eine Aufgabe erledigt wird; MCP stellt die Werkzeuge und Daten bereit, mit denen sie erledigt wird.",
    "Agent Skills sind ein offener Standard, den Anthropic im Oktober 2026 an die Agentic AI Foundation der Linux Foundation übergeben hat.",
    "Ein Skill kann ausführbaren Code enthalten und sollte deshalb vor der Installation geprüft werden wie jede andere Software."
  ],
  "steckbriefFakten": [
    {
      "label": "Pflichtfelder in SKILL.md",
      "wert": "name (max. 64 Zeichen), description (max. 1.024 Zeichen) (agentskills.io)"
    },
    {
      "label": "Metadaten je Skill beim Start",
      "wert": "rund 100 Tokens (agentskills.io)"
    },
    {
      "label": "Empfohlene Größe der Anweisung",
      "wert": "unter 5.000 Tokens, SKILL.md unter 500 Zeilen (agentskills.io)"
    },
    {
      "label": "Träger",
      "wert": "Agentic AI Foundation (Linux Foundation), seit 22. Oktober 2026 (Anthropic)"
    },
    {
      "label": "Verbreitung",
      "wert": "mehr als 70 Agentenplattformen (Anthropic, Oktober 2026)"
    }
  ],
  "verwandteBegriffe": [
    "mcp-model-context-protocol",
    "kontext-engineering",
    "ki-agent",
    "subagent",
    "system-prompt",
    "agent-harness",
    "tool-poisoning",
    "kontextfenster"
  ],
  "verwandteArtikel": [
    "claude-code-mods",
    "claude-code-subagents-explore-agent"
  ],
  "verwandteProjekte": [
    "seo-agent-multi-agent-system"
  ],
  "quellen": [
    {
      "titel": "Agent Skills: Specification",
      "url": "https://agentskills.io/specification",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Anthropic (2026): Donating Agent Skills to the Agentic AI Foundation",
      "url": "https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Anthropic Engineering (2025): Equipping agents for the real world with Agent Skills",
      "url": "https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills",
      "abgerufen": "2026-12-31"
    },
    {
      "titel": "Model Context Protocol: Skills Extension",
      "url": "https://modelcontextprotocol.io/extensions/skills/overview",
      "abgerufen": "2026-12-31"
    }
  ],
  "faq": [
    {
      "frage": "Was sind Agent Skills?",
      "antwort": "Agent Skills sind Ordner, die einem KI-Agenten Fachwissen für eine bestimmte Aufgabe mitgeben. Jeder Skill enthält eine Datei SKILL.md mit Name, Beschreibung und Arbeitsanweisungen, dazu bei Bedarf Skripte, Referenzdokumente und Vorlagen. Der Agent kennt zunächst nur die Kurzbeschreibungen und lädt den vollständigen Skill erst, wenn eine Aufgabe dazu passt."
    },
    {
      "frage": "Was ist der Unterschied zwischen Agent Skills und MCP?",
      "antwort": "MCP verbindet einen Agenten mit Werkzeugen und Daten, etwa einer Datenbank oder einem Ticketsystem. Ein Skill beschreibt, wie der Agent eine Aufgabe erledigt: in welcher Reihenfolge, nach welchen Regeln, mit welchen Vorlagen. Beide ergänzen sich. Ein Skill für einen Monatsbericht kann zum Beispiel vorgeben, welche MCP-Werkzeuge in welcher Reihenfolge aufzurufen sind."
    },
    {
      "frage": "Welche Programme unterstützen Agent Skills?",
      "antwort": "Laut Anthropic unterstützen mehr als 70 Agentenplattformen das Format, darunter ChatGPT, Cursor, GitHub Copilot und VS Code (Anthropic, Oktober 2026). Weil ein Skill nur aus Dateien in einem Ordner besteht, lässt er sich zwischen diesen Programmen weitergeben. Welche optionalen Felder ein Programm auswertet, kann sich unterscheiden."
    },
    {
      "frage": "Sind Agent Skills ein Sicherheitsrisiko?",
      "antwort": "Sie können eines sein. Ein Skill enthält Anweisungen, denen der Agent folgt, und oft Skripte, die er ausführt. Ein manipulierter Skill kann den Agenten deshalb zu unerwünschten Aktionen bringen. Anthropic empfiehlt, Skills nur aus vertrauenswürdigen Quellen zu installieren und fremde Skills vorher vollständig zu lesen, einschließlich der mitgelieferten Dateien (Anthropic, 2025)."
    },
    {
      "frage": "Wie lang darf eine SKILL.md sein?",
      "antwort": "Die Spezifikation empfiehlt, die Anweisungen unter 5.000 Tokens und die Datei unter 500 Zeilen zu halten. Ausführliches Nachschlagematerial gehört in eigene Dateien im Ordner references, die der Agent nur bei Bedarf öffnet (agentskills.io). So bleibt das Kontextfenster frei für die eigentliche Aufgabe."
    }
  ]
}
---

## Beispiel aus der Praxis

Ozan Orhans [SEO-Agent](/projekte/seo-agent-multi-agent-system/) arbeitet nach festen Skills. Jede wiederkehrende Aufgabe ist eine lesbare Markdown-Datei: was zu prüfen ist, welche Daten dafür geholt werden, wie das Ergebnis aussehen soll. Der Agent wählt zur Anfrage den passenden Skill und holt die Daten über MCP-Werkzeuge.

Der Nutzen zeigt sich bei Korrekturen. Wenn eine Auswertung nicht passt, lässt sich in der Datei nachlesen, was der Agent tun sollte, und die Vorgabe dort ändern. Die Dateien liegen in der Versionsverwaltung, jede Änderung an einer Arbeitsanweisung ist damit nachvollziehbar wie eine Änderung am Code.

Die Rechenarbeit steckt bewusst woanders: Datenbeschaffung und Trendvergleich laufen deterministisch außerhalb des Modells. Der Skill beschreibt den Ablauf und die Kommunikation, die Zahlen kommen aus Code.

## Wie ist ein Agent Skill aufgebaut?

Ein Skill ist ein Ordner. Pflicht ist nur die Datei `SKILL.md`, die mit einem YAML-Kopf beginnt und danach Markdown enthält (agentskills.io).

```
monatsbericht/
├── SKILL.md          Pflicht: Metadaten und Anweisungen
├── scripts/          optional: ausführbarer Code
├── references/       optional: Nachschlagematerial
└── assets/           optional: Vorlagen und Ressourcen
```

Der Kopf hat zwei Pflichtfelder:

| Feld | Pflicht | Regel |
| --- | --- | --- |
| `name` | Ja | Höchstens 64 Zeichen, Kleinbuchstaben, Ziffern und Bindestriche, gleich dem Ordnernamen |
| `description` | Ja | Höchstens 1.024 Zeichen; beschreibt, was der Skill tut und wann er gebraucht wird |
| `license` | Nein | Lizenzname oder Verweis auf eine Lizenzdatei |
| `compatibility` | Nein | Höchstens 500 Zeichen; Anforderungen an die Umgebung |
| `metadata` | Nein | Freie Schlüssel-Wert-Paare |
| `allowed-tools` | Nein | Vorab freigegebene Werkzeuge; als experimentell gekennzeichnet |

Die Beschreibung ist das wichtigste Feld. Anhand dieses einen Absatzes entscheidet der Agent, ob er den Skill lädt. Eine Beschreibung wie „Hilft mit PDFs“ führt dazu, dass der Skill zu oft oder nie gewählt wird.

## Wie lädt ein Agent einen Skill?

Skills werden in drei Stufen geladen. Die Spezifikation nennt das Progressive Disclosure (agentskills.io):

1. **Metadaten:** Name und Beschreibung aller Skills stehen von Beginn an im Kontext, je rund 100 Tokens.
2. **Anweisungen:** Passt eine Aufgabe, liest der Agent den Rest der `SKILL.md`. Empfohlen sind weniger als 5.000 Tokens.
3. **Ressourcen:** Skripte, Referenzen und Vorlagen öffnet er erst, wenn die Anweisung darauf verweist.

Dadurch kann ein Agent viele Skills kennen, ohne dass sein [Kontextfenster](/glossar/kontextfenster/) damit gefüllt ist. Das ist der Unterschied zu einem langen [System-Prompt](/glossar/system-prompt/), in dem jede Anweisung bei jeder Anfrage mitgeschickt wird. Skills sind deshalb ein Baustein im [Kontext-Engineering](/glossar/kontext-engineering/).

## Was ist der Unterschied zwischen Agent Skills und MCP?

| Merkmal | Agent Skills | MCP |
| --- | --- | --- |
| Liefert | Vorgehen, Regeln, Vorlagen | Werkzeuge, Daten, Verbindungen zu Systemen |
| Form | Ordner mit Markdown und Dateien | Server mit Protokoll |
| Läuft | Im Agenten, als geladener Kontext | Als eigener Prozess oder Dienst |
| Anmeldung | Keine eigene | OAuth oder Schlüssel je Server |
| Typischer Inhalt | „So erstellst du den Monatsbericht“ | „Hier sind die Abfragen für die Datenbank“ |

Die beiden Standards wachsen zusammen. Für das [Model Context Protocol](/glossar/mcp-model-context-protocol/) gibt es eine Skills-Erweiterung, über die ein Server Skills ausliefern kann (MCP, Skills Extension). Seit Oktober 2026 liegen beide bei derselben Stiftung.

Ein dritter verwandter Begriff ist der [Subagent](/glossar/subagent/). Er ist ein eigener Agentenlauf mit eigenem Kontext. Ein Skill ist dagegen Wissen, das in den laufenden Kontext geladen wird.

## Wem gehört der Standard?

Anthropic hat Skills im Oktober 2025 vorgestellt und im Dezember 2025 als offenen Standard veröffentlicht. Am 22. Oktober 2026 hat das Unternehmen den Standard an die Agentic AI Foundation übergeben, eine Stiftung unter dem Dach der Linux Foundation (Anthropic, 2026).

Zum Zeitpunkt der Übergabe nannte Anthropic mehr als 70 Agentenplattformen, die das Format unterstützen, eine Million veröffentlichte Skills und knapp 280 Millionen Installationen. Angekündigt sind versionierte Fassungen der Spezifikation, ein Verfahren für Änderungsvorschläge und Hinweise zur Sicherheit (Anthropic, 2026). Die Zahlen stammen vom Urheber des Standards.

## Welche Risiken haben Agent Skills?

Ein Skill ist Text, dem der Agent folgt, und oft Code, den er ausführt. Daraus ergeben sich dieselben Fragen wie bei jeder fremden Software.

**Versteckte Anweisungen.** Eine Anweisung im Skill wirkt wie ein Teil des Auftrags. Das Muster gleicht dem [Tool Poisoning](/glossar/tool-poisoning/) bei MCP, nur an anderer Stelle.

**Mitgelieferte Skripte.** Was im Ordner `scripts` liegt, läuft mit den Rechten des Agenten. Anthropic rät, Skills nur aus vertrauenswürdigen Quellen zu installieren und bei fremden Skills alle Dateien zu prüfen, besonders Abhängigkeiten und Netzwerkzugriffe (Anthropic, 2025).

**Veraltete Vorgaben.** Ein Skill, der einen alten Ablauf beschreibt, wird weiter befolgt. Versionierung und ein Verantwortlicher je Skill helfen mehr als jede Technik.

Dieselben Fragen stellen sich bei Plugins für Claude Code; der Artikel [Claude Code Mods erklärt](/blog/claude-code-mods/) geht auf den sicheren Einsatz ein.
