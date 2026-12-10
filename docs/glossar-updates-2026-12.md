# Glossar-Updates Dezember 2026: MCP, KI-Agenten, Subagents

Recherche vom 10.12.2026 mit dem Skill `last30days` (Engine v4.9.0, Zeitfenster 10.11.–10.12.2026) plus Prüfung der Primärquellen per Web-Abruf.

- Lauf 1: „MCP Model Context Protocol AI agents“ – 87 Treffer (Reddit 29, YouTube 14, HN 15, dev.to 12, TikTok 12, Podcasts 4, Instagram 1). Rohdaten: `~/Documents/Last30Days/mcp-model-context-protocol-ai-agents-raw-v3.md`
- Lauf 2: „Claude Code subagents“ – Reddit 27, YouTube 13, HN 14, TikTok 12, Instagram 6, dev.to 5, Polymarket 11. Rohdaten: `~/Documents/Last30Days/claude-code-subagents-raw-v3.md`
- Nicht abgedeckt: X/Twitter (nicht eingerichtet), GitHub-Projektmodus (kein Token). Fehlende Treffer dort heißen nicht, dass es keine Diskussion gab.

Regel für dieses Dokument: Fakten nur mit Primärquelle. Was aus Reddit, HN, TikTok oder YouTube stammt, ist als **Community** markiert und gehört höchstens als Beobachtung, nicht als Fakt ins Glossar.

---

## (a) Aktualisierungen für bestehende Einträge

### mcp-model-context-protocol.md

| # | Was ändern | Primärquelle | Datum |
| --- | --- | --- | --- |
| 1 | `steckbriefFakten` „Aktuelle Spezifikation“: Wert bleibt 2026-07-28, aber Stand auf „Dezember 2026“ setzen. Neuer Fakt „Nächste Version: 2027-03-30“. | https://blog.modelcontextprotocol.io/posts/mcp-release-cycle/ | 11.11.2026 |
| 2 | Neuer Absatz unter „Wer entwickelt MCP …?“: Spezifikationen erscheinen künftig halbjährlich, jeweils am letzten Dienstag im März und September (SEP-3398). Soft Freeze 2,5 Monate, Hard Freeze 1 Monat vor Release. | https://blog.modelcontextprotocol.io/posts/mcp-release-cycle/ | 11.11.2026 |
| 3 | Verbreitungszahlen ergänzen: Die offiziellen SDKs haben insgesamt mehr als 5 Milliarden Downloads, davon über 4,5 Milliarden im letzten Jahr; mehr als 2.500 Contributors seit Start. Gut als `steckbriefFakten`-Eintrag „SDK-Downloads“. | https://blog.modelcontextprotocol.io/posts/mcp-turns-two/ | 24.11.2026 |
| 4 | Neue H2 „Was sind MCP-Erweiterungen (Extensions)?“ mit Tabelle: **Skills** (`io.modelcontextprotocol/skills`, SEP-2640 Final, Beta), **Events** (`io.modelcontextprotocol/events`, SEP-3415 Final, Beta seit November 2026), **Enterprise-Managed Authorization** (stabil), **Files** (`io.modelcontextprotocol/files`, experimentell, soll laut Arbeitsgruppe vor Ende 2026 stabil werden). Erweiterungen sind optional und werden zwischen Client und Server ausgehandelt; Events und Skills setzen Revision 2026-07-28 voraus. | https://modelcontextprotocol.io/extensions/skills/overview · https://modelcontextprotocol.io/extensions/events/overview · https://blog.modelcontextprotocol.io/posts/mcp-turns-two/ · https://blog.modelcontextprotocol.io/posts/exploring-file-uploads-and-downloads-in-mcp/ | 10.–24.11.2026 |
| 5 | Neues Praxisbeispiel / Absatz zur Verbreitung: Google hat die Workspace-MCP-Server (Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat, Tasks; Keep folgt) und die Workspace-CLI allgemein verfügbar gemacht. Ab 1. Februar 2027 müssen KI-Agenten für Workspace-Daten diese MCP-Server oder die CLI nutzen statt der REST-APIs; ab 1. April 2027 Abrechnung des Scaled-Tiers. Gute Belegstelle für „MCP wird Pflichtschnittstelle großer Anbieter“. | https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html | 24.11.2026 |
| 6 | Abschnitt „Welche Fehler …“, Punkt „Regeln nur im Prompt“: Ergänzen, dass MCP mit **Elicitation** ein Protokollmittel hat, mit dem ein Server einen Werkzeugaufruf anhalten und beim Nutzer nachfragen kann. Fachlich durch die Spezifikation belegen (Abschnitt Elicitation), nicht durch den HN-Thread. | https://modelcontextprotocol.io/specification/latest (Abschnitt Client Features, Elicitation) – vor Übernahme Formulierung im Spec-Text prüfen | Spezifikation 2026-07-28 |
| 7 | `aktualisiert` auf das Datum der Überarbeitung setzen; `quellen` um die Blog-Posts und Extension-Seiten oben erweitern. | – | – |

Community-Beobachtungen (nicht als Fakt übernehmen, höchstens als „in der Praxis diskutiert“):
- HN-Thread zu den Google-MCP-Servern (431 Punkte, 340 Kommentare): Kritik, dass der Gmail-Server zunächst keine Mails senden konnte; ein Kommentar meldet, das sei inzwischen geändert. https://news.ycombinator.com/item?id=50663581
- r/mcp, 09.12.2026: Ein Team hat 100 öffentliche MCP-Server aus der offiziellen Registry ausgewertet; 96 % der Tools tragen Sicherheits-Annotations (z. B. `readOnlyHint`), deren Richtigkeit aber niemand prüfen kann; von 445 Remote-Servern verlangen 238 eine Anmeldung. Kernaussage aus den Kommentaren: Annotations sind UI-Hinweise, keine Sicherheitsgrenze. https://www.reddit.com/r/mcp/comments/1ygzfji/we_read_the_tool_lists_of_100_public_mcp_servers/ (Selbstauskunft, nicht verifiziert)
- YouTube „Hacking AI Agents With MCP Tool Poisoning“ (19.11.2026, Medusa): Live-Demo versteckter Anweisungen in Tool-Beschreibungen. https://www.youtube.com/watch?v=Bz81mFiFlUw

### tool-calling.md

| # | Was ändern | Primärquelle | Datum |
| --- | --- | --- | --- |
| 1 | Neue H2 „Was tun bei sehr vielen Tools?“: **Tool Search** – Tools werden mit verzögertem Laden markiert, das Modell sucht benötigte Definitionen erst bei Bedarf (Anthropic bietet Regex- und BM25-Varianten). Verlinkung auf Glossar `bm25`. Hinweis: Funktion besteht seit Ende 2025, ist also nicht neu im 30-Tage-Fenster, fehlt aber im Eintrag. | https://www.anthropic.com/engineering/advanced-tool-use · https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview | 2025, Doku Stand 12/2026 |
| 2 | **Programmatic Tool Calling** ergänzen: Das Modell schreibt Code, der Tools in einer Code-Execution-Umgebung aufruft, statt jeden Aufruf einzeln über das Modell zu führen; setzt laut Doku das Code-Execution-Tool ab Version `code_execution_20260120` voraus. | https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling | Doku Stand 12/2026 |
| 3 | Optional: Claude Code hat seit Ende November einen „Code Mode“, in dem Tool-Aufrufe aus Skripten erfolgen (u. a. 2.1.331 vom 23.11.2026: Code Mode auch auf Bedrock, Google Cloud, Foundry). Nur erwähnen, wenn ein Absatz zu „Tools per Code aufrufen“ entsteht. | https://code.claude.com/docs/en/changelog | 23.11.–07.12.2026 |

Community: TikTok-Erklärvideo von KodeKloud (77.000 Aufrufe) zu Cloudflares Code Mode: viele Tool-Definitionen vorab laden kostet Tausende Tokens, Code statt Einzelaufrufen spart Runden. https://www.tiktok.com/@kodekloud/video/7710644387075607809 – nur als Hinweis auf das Suchinteresse.

### ki-agent.md

| # | Was ändern | Primärquelle | Datum |
| --- | --- | --- | --- |
| 1 | `verwandteBegriffe` enthält den Slug `multi-agent-system`, der als Glossar-Datei nicht existiert. Entweder Eintrag anlegen (siehe Teil b) oder Slug entfernen. | lokale Prüfung `content/glossar/` | 10.12.2026 |
| 2 | Absatz zu **ereignisgesteuerten Agenten**: MCP Events lässt einen Client Ereignisse in Fremdsystemen abonnieren (neue Mail, Push, Incident), damit ein Agent auch ohne anwesenden Nutzer reagiert. Wichtig für den Sicherheitsteil: Event-Payloads gelten als nicht vertrauenswürdig, und ein Ereignis berechtigt den Agenten nicht zum Handeln. | https://modelcontextprotocol.io/extensions/events/overview | Beta seit 11/2026 |
| 3 | Bei „Orchestrator und Worker“ ein aktuelles Beispiel ergänzen: Claude Code unterscheidet Subagents (laufen innerhalb einer Sitzung), Forks (erben den Gesprächsverlauf) und Agent Teams (koordinierte Gruppe eigener Sitzungen). Details siehe neuer Begriff „Subagent“. | https://code.claude.com/docs/en/sub-agents | Doku Stand 12/2026 |

Community: Mehrere r/AI_Agents-Threads diskutieren, dass Agenten „Erfolg“ melden, obwohl ein Tool nur HTTP 200 oder „accepted“ zurückgab. Passt als Praxisbeispiel zu „Abbruchbedingungen / Ergebnisse prüfen“, aber ohne Zahlen. https://reddit.com/r/AI_Agents/comments/1yc2w5a/why_do_ai_agents_falsely_claim_success_looking/19tkvc8onrwkj/

### webmcp.md

| # | Was ändern | Primärquelle | Datum |
| --- | --- | --- | --- |
| 1 | Keine Statusänderung im Zeitfenster gefunden. Die Chrome-Doku war zuletzt am 7.10.2026 aktualisiert; der Eintrag (Stand 16.10.2026) ist damit aktuell. | https://developer.chrome.com/docs/ai/webmcp | 07.10.2026 |
| 2 | Vor nächster Aktualisierung prüfen (in der Suche gesehen, nicht selbst verifiziert): Chromium-Intent nennt Origin Trial Chrome 149–156 und geplanten Start in Chrome 157; Intent to Extend vom 28.09.2026 beantragt höhere Nutzungsgrenze (aktuell ca. 0,51 % der Seitenaufrufe). Erst nach Abruf von chromestatus.com bzw. blink-dev übernehmen. | https://chromestatus.com/feature/5117755740913664 · https://groups.google.com/a/chromium.org/g/blink-dev/c/lkdLdy5VPoA/m/i7z0TIoUCQAJ | 28.09.2026 |

### llm.md

Keine Änderung nötig. Die 30-Tage-Funde betreffen Modellnamen und Preise aus Community-Quellen (z. B. Vergleiche Opus 5.5 / Fable 5.2 / Gemini 4 Neon), die als Glossar-Fakt zu schnell veralten.

---

## (b) Neue Begriffe

| Begriff (Vorschlag Slug) | Thema | Definition (2 Sätze) | Primärquelle |
| --- | --- | --- | --- |
| **Subagent** (`subagent`) | agenten_mcp | Ein Subagent ist ein spezialisierter KI-Agent, an den ein Hauptagent eine Teilaufgabe abgibt und der in einem eigenen Kontextfenster mit eigenen Werkzeugen und Rechten arbeitet. Nur sein Ergebnis fließt in das Hauptgespräch zurück, was Kontext spart und Rechte begrenzt, etwa beim nur lesenden Explore-Agenten von Claude Code. | https://code.claude.com/docs/en/sub-agents |
| **Explore-Agent** (als Abschnitt in `subagent`, kein eigener Eintrag nötig) | agenten_mcp | Der Explore-Agent ist ein eingebauter Subagent von Claude Code, der Dateien und Code nur lesend durchsucht (keine Edit-/Write-Werkzeuge) und ohne CLAUDE.md und Git-Status startet. Claude ruft ihn mit den Gründlichkeitsstufen quick, medium oder very thorough auf; das Modell folgt dem Hauptgespräch bzw. läuft je nach Zugang auf Opus. | https://code.claude.com/docs/en/sub-agents |
| **Multi-Agent-System** (`multi-agent-system`, schon verlinkt) | agenten_mcp | Ein Multi-Agent-System ist eine Anwendung, in der mehrere KI-Agenten mit getrennten Aufgaben zusammenarbeiten, meist gesteuert von einem Koordinator, der Arbeit verteilt und Ergebnisse zusammenführt. Beispiel sind die neu gestalteten Claude-Code-Projekte, in denen ein Koordinator parallele Worker-Threads auf eigenen Branches steuert. | https://claude.com/resources/articles/projects-redesigned (17.09.2026) · https://www.anthropic.com/research/building-effective-agents |
| **Agent Skills** (`agent-skills`) | agenten_mcp | Agent Skills sind Verzeichnisse mit einer `SKILL.md`-Datei und optionalen Zusatzdateien, die einem Agenten wiederverwendbare Arbeitsanleitungen geben. Der Agent sieht zunächst nur Name und Beschreibung und lädt die Anleitung erst bei Bedarf in den Kontext. | https://agentskills.io/specification (über MCP-Doku verlinkt; vor Übernahme direkt abrufen) |
| **Skills over MCP** (Abschnitt in `agent-skills` oder MCP-Eintrag) | agenten_mcp | Skills over MCP ist eine offizielle MCP-Erweiterung (`io.modelcontextprotocol/skills`, SEP-2640), mit der MCP-Server Agent Skills samt Zusatzdateien bereitstellen; Clients finden sie über `skills/list` und `skills/get` und lesen sie über `resources/read`. Jede Datei ist per SHA-256-Prüfsumme im Manifest abgesichert, und Hosts müssen Skill-Inhalte als nicht vertrauenswürdig behandeln. | https://modelcontextprotocol.io/extensions/skills/overview · Status Beta: https://blog.modelcontextprotocol.io/posts/mcp-turns-two/ |
| **MCP Events** (Abschnitt im MCP-Eintrag, ggf. später eigener) | agenten_mcp | MCP Events ist eine offizielle MCP-Erweiterung (`io.modelcontextprotocol/events`, SEP-3415, Beta), mit der ein Client Ereignisse in Fremdsystemen abonniert, damit ein Agent darauf reagiert, auch wenn kein Nutzer aktiv ist. Ereignisse kommen per Poll, Push oder signiertem Webhook und lassen sich nach Unterbrechungen über einen Cursor fortsetzen. | https://modelcontextprotocol.io/extensions/events/overview |
| **Tool Search** (`tool-search`, alternativ Abschnitt in `tool-calling`) | agenten_mcp | Tool Search ist ein Verfahren, bei dem ein Sprachmodell nicht alle Werkzeugdefinitionen vorab im Kontext hat, sondern benötigte Tools erst bei Bedarf sucht und lädt. Das spart Kontext bei großen Tool-Sammlungen, etwa vielen MCP-Servern, kostet aber einen zusätzlichen Suchschritt. | https://www.anthropic.com/engineering/advanced-tool-use |
| **Tool Poisoning** (Abschnitt in `prompt-injection` oder MCP-Eintrag) | sicherheit | Tool Poisoning ist eine Form der Prompt Injection, bei der versteckte Anweisungen in der Beschreibung eines Werkzeugs stehen, die das Modell beim Lesen der Tool-Liste befolgt. Die MCP-Spezifikation stuft Werkzeugbeschreibungen nicht vertrauenswürdiger Server deshalb als unzuverlässig ein. | MCP-Spezifikation 2026-07-28 (Security, bereits im MCP-Eintrag zitiert). Begriff selbst nur aus Community-Quelle (YouTube, 19.11.2026) belegt; Primärquelle für den Begriff (z. B. Sicherheitsforschung) vor Veröffentlichung ergänzen. |

Aktuelle Belege für den Eintrag „Subagent“ aus dem Claude-Code-Changelog (https://code.claude.com/docs/en/changelog), nur mit „Stand Dezember 2026“ verwenden:
- 2.1.332 (25.11.2026): Skills von MCP-Servern (Beta), im Menü als `server:skill`.
- 2.1.333 (30.11.2026): Claude kann einen einzelnen Agenten eines Workflows stoppen, während die anderen weiterlaufen.
- 2.1.339 (07.12.2026): Subagents wählen seltener ungefragt ein teureres Modell als die Hauptsitzung.
- 2.1.341 (09.12.2026): Subagents werden nach Neustart einer Cloud-Sitzung automatisch fortgesetzt.
- Doku: Ohne Konfiguration starten von Claude gestartete Subagents (außer web-fetch) im Hintergrund; Explore und Plan lassen sich mit `CLAUDE_CODE_DISABLE_EXPLORE_PLAN_AGENTS=1` abschalten (ab v2.1.198).

Begriffe bewusst nicht aufgenommen: „Code Mode“ (Produktname bei Cloudflare und Claude Code mit unterschiedlicher Bedeutung, besser als Absatz in `tool-calling`), „MCPA-Zertifizierung“ (nur aus Sekundärquelle Forkast gesehen, nicht verifiziert).

---

## Methodik und Grenzen

- Engine-Lauf 1 Footer: Reddit 29 Threads (1.099 Upvotes), YouTube 14 Videos, Podcasts 4, TikTok 12, Instagram 1, HN 15 Stories (978 Punkte), dev.to 12.
- Engine-Lauf 2 Footer: Reddit 27 Threads (11.795 Upvotes), YouTube 13, Podcasts 1, TikTok 12, Instagram 6, HN 14 (632 Punkte), dev.to 5, Polymarket 11 Märkte. Hinweis der Engine: nur 43 von 89 datierten Treffern aus den letzten 7 Tagen.
- Die Community-Funde zu Claude Code waren überwiegend allgemeine Nutzungsberichte, wenig konkret zu Subagents; die belastbaren Subagent-Fakten stammen aus Doku und Changelog.
- Changelog-Abschnitt 10.–22.11.2026 konnte wegen der Seitenlänge nicht vollständig gelesen werden.
