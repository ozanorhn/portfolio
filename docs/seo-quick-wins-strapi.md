# SEO-Quick-Wins für Strapi (aus GSC, 11.09.–09.12.2026)

Blogtexte kommen aus Strapi (Read-only-Token im Build), deshalb hier zum Übernehmen.
Nach dem Speichern in Strapi den Workflow „Strapi-Blog auf ALL-INKL veröffentlichen“ laufen lassen.

## 1. Reverse Engineering mit Claude (`reverse-engineering-claude-ghidra-mcp`)

**Warum:** 45 von 89 Klicks der ganzen Website. Viele Suchanfragen stehen auf Position 5–10 und bekommen kaum Klicks:
`claude reverse engineering` (111 Impr., Pos. 9,6, 0 Klicks), `rea ghidra` / `ghidra rea` (62, Pos. 9),
`ghidra claude code` (22, Pos. 7,2), `ghidra mcp` (Pos. 12,7), `reverse engineering mcp` (Pos. 12,2).

**seoTitel** (alt: „Reverse Engineering mit Claude: Ghidra MCP, REA & Grenzen“)
```
Claude Reverse Engineering: Ghidra MCP, REA & Claude Code
```

**seoBeschreibung**
```
Reverse Engineering mit Claude: Ghidra MCP und REA in Claude Code einrichten, warum Claude manche Anfragen blockt und was § 69e UrhG erlaubt.
```

**Neuer Abschnitt** nach „Welche MCP-Server es für Reverse Engineering gibt“ (deckt `ghidra claude code`, `ghidra mcp` ab):

> ## Ghidra MCP in Claude Code einrichten
>
> 1. Ghidra installieren und das Projekt mit der Binärdatei öffnen und analysieren lassen.
> 2. Die Ghidra-MCP-Erweiterung in Ghidra installieren (File → Install Extensions) und das Plugin aktivieren.
> 3. Die MCP-Brücke als Server in Claude Code eintragen (`claude mcp add …`).
> 4. In Claude Code mit `/mcp` prüfen, ob der Server verbunden ist und seine Werkzeuge anzeigt.
> 5. Mit einer kleinen, eigenen Testdatei anfangen, nicht mit fremder Software.
>
> ⚠️ Befehle, Pfade und Plugin-Namen vor dem Veröffentlichen mit der aktuellen README des verwendeten Ghidra-MCP-Repos abgleichen und nur übernehmen, was du selbst getestet hast.

**Neue FAQ-Einträge**
- *Wie verbinde ich Ghidra mit Claude Code?* Über einen Ghidra-MCP-Server: Plugin in Ghidra aktivieren, Server mit `claude mcp add` eintragen, Verbindung mit `/mcp` prüfen.
- *Was ist der Unterschied zwischen REA und Ghidra MCP?* (Antwort aus dem bestehenden REA-Abschnitt in zwei Sätzen zusammenfassen.)

**geändert-Datum:** Wird beim Speichern in Strapi aktualisiert, damit Google und Antwortsysteme den Artikel als aktuell sehen.

## 2. Claude Code Mods (`claude-code-mods`)

**Warum:** `claude mods beispiele` steht auf Position 8,2 (43 Impr.), `claude code mods` auf 19 (25 Impr.). Der Artikel hat bisher nur ein einziges Beispiel.

**seoTitel** (alt: „Claude Code Mods: Funktionen, Beispiele, Sicherheit“)
```
Claude Code Mods: Beispiele, Aufbau und Sicherheit
```

**seoBeschreibung**
```
Claude Code Mods mit Beispielen: was die JS-/TS-Plugins können, wie sie sich von Hooks, Skills und MCP unterscheiden und wie man sie sicher einsetzt.
```

**Abschnitt erweitern:** „Beispiel: einen Tool-Aufruf blockieren“ umbenennen in **„Beispiele für Claude Code Mods“** und zwei bis drei weitere kurze Beispiele ergänzen, die du selbst gebaut oder getestet hast (z. B. Prompt umschreiben, Berechtigung entscheiden, Oberfläche erweitern; das sind die Fähigkeiten, die der Artikel schon nennt).

## 3. Interne Links (in Strapi unter „Verwandte Artikel“)

- `claude-code-mods`, `mcp-server-mit-n8n-erstellen` und `mcp-2026-07-28-zustandslose-spezifikation` verlinken schon auf den Reverse-Engineering-Artikel. Zusätzlich aus `agentic-rag-mcp-architektur` darauf verlinken.
- Im Fließtext des Reverse-Engineering-Artikels auf `/blog/claude-code-mods/` verlinken (Thema: Claude Code erweitern).

## 4. Außerhalb des Codes

- `.htaccess` wird vom FTPS-Deployment ausgelassen. Nach dem Merge **manuell per FTP/KAS hochladen**.
- Search Console: Nach dem Upload die URL des Reverse-Engineering-Artikels unter „URL-Prüfung“ erneut zur Indexierung einreichen.
- Für die Namenssuche „ozan orhan“ (Pos. 7,4): Auf LinkedIn und GitHub die Website `https://ozan-orhan.com/` im Profil eintragen.

## 5. Zu lange Blog-Titles kürzen (Google schneidet ab ~60 Zeichen ab)

Gemessen am 10.12.2026 auf der Live-Seite. Vorschläge kürzen nur, sie fügen keine neuen Aussagen hinzu.

| Artikel | aktuell (Zeichen) | neuer seoTitel |
|---|---|---|
| `rag-berechtigungsmanagement-company-brain` | 66 | RAG-Berechtigungen: RBAC & Pre-Filtering im Company Brain |
| `ai-workspace-vergleich-claude-canvas-copilot` | 65 | Claude Projects vs. ChatGPT Canvas vs. Copilot Pages |
| `ki-meeting-assistenten-vergleich-dsgvo` | 64 | KI-Meeting-Assistenten: Vergleich, DSGVO & § 201 StGB |
| `ki-sichtbarkeit-messen-metriken-ga4-prompt-tracking` | 61 | KI-Sichtbarkeit messen: Metriken, Prompt-Tracking & GA4 |
| `geo-b2b-leitfaden-ki-sichtbarkeit` | 61 | GEO für B2B: In ChatGPT & AI Overviews zitiert werden |
| `ki-telefonagent-praxiseinsatz-kmu-handwerk` | 61 | KI-Telefonagent: Voice AI für KMU & Handwerk |
| `human-in-the-loop-ki-agenten` | 61 | Human-in-the-Loop für KI-Agenten: Freigabe-Architekturen |
