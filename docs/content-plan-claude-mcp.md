# Content-Plan: Cluster Claude · MCP · Reverse Engineering

Grundlage: GSC 11.09.–09.12.2026. Der Reverse-Engineering-Artikel bringt 51 % aller Klicks,
Google ordnet die Website diesem Themenfeld bereits zu. Neue Artikel hier haben die besten Chancen.

Regeln für alle drei Artikel:
- Nur Schritte, Befehle und Ergebnisse veröffentlichen, die du selbst getestet hast. Erfahrung aus erster Hand ist
  das, was Google (E-E-A-T) und KI-Assistenten von generischen Texten unterscheidet.
- Antwort zuerst: die ersten zwei Sätze beantworten die Suchanfrage vollständig (wird so in KI-Antworten zitiert).
- Kernaussagen, Fakten (mit Quelle) und FAQ in Strapi ausfüllen, damit Schema und llms.txt sie übernehmen.
- Verwandte Artikel: jeweils den Reverse-Engineering-Artikel und die anderen beiden Artikel dieses Plans.
- Nach dem Deploy: URL in der Search Console einreichen; IndexNow läuft automatisch.

## 1. Ghidra MCP mit Claude Code einrichten

- **Ziel-Suchanfragen:** ghidra mcp (Pos. 12,7), ghidra claude code (7,2), claude ghidra mcp (6,9), ghidra mcp claude (8,2)
- **Suchintention:** Anleitung (How-to)
- **seoTitel:** Ghidra MCP mit Claude Code einrichten: Anleitung
- **Slug:** `ghidra-mcp-claude-code-einrichten`
- **Gliederung:**
  1. Was du am Ende hast (ein Satz plus Screenshot)
  2. Voraussetzungen (Ghidra-Version, Java, Python, Claude-Code-Version, die du verwendet hast)
  3. Schritt 1: Ghidra-Erweiterung installieren
  4. Schritt 2: MCP-Server in Claude Code eintragen
  5. Schritt 3: Verbindung mit `/mcp` prüfen
  6. Erste Analyse: ein konkretes Beispiel mit eigener Testdatei
  7. Typische Fehler und Lösungen (was bei dir schiefging)
  8. Wann Claude die Anfrage ablehnt (Link auf den bestehenden Artikel)
- **FAQ:** Kostet Ghidra MCP etwas? · Funktioniert es auch mit Claude Desktop? · Welche Ghidra-Version wird gebraucht?

## 2. Ghidra MCP, IDA Pro MCP und REA im Vergleich

- **Ziel-Suchanfragen:** reverse engineering mcp (Pos. 12,2), rea ghidra / ghidra rea (≈9), reverse engineering claude (9,2)
- **Suchintention:** Vergleich, Entscheidung
- **seoTitel:** Reverse Engineering MCP: Ghidra, IDA Pro und REA im Vergleich
- **Slug:** `reverse-engineering-mcp-vergleich`
- **Gliederung:**
  1. Kurzantwort: welches Werkzeug für wen (Tabelle)
  2. Vergleichstabelle: Kosten, Lizenz, unterstützte Formate, Einrichtung, Stärken, Grenzen
  3. Ghidra MCP
  4. IDA Pro MCP
  5. REA
  6. Gleiche Aufgabe, drei Werkzeuge: dein Testergebnis
  7. Rechtlicher Rahmen in Deutschland (kurz, Link auf § 69e UrhG im bestehenden Artikel)
- **FAQ:** Welcher Reverse-Engineering-MCP-Server ist kostenlos? · Brauche ich eine IDA-Lizenz?

## 3. Claude Code Mods: Beispiele zum Nachbauen

- **Ziel-Suchanfragen:** claude mods beispiele (Pos. 8,2), claude code mods (19), claude code mos (Tippfehler, 2,3)
- **Suchintention:** Beispiele, Inspiration
- **Option:** Statt eines neuen Artikels den bestehenden `claude-code-mods` um diese Beispiele erweitern. Das ist
  besser, wenn sonst zwei Artikel um dieselben Suchanfragen konkurrieren (Kannibalisierung).
- **seoTitel (falls neu):** Claude Code Mods: 5 Beispiele zum Nachbauen
- **Gliederung:**
  1. Kurz: was ein Mod ist (Link auf den Grundlagenartikel)
  2. Fünf Beispiele, je mit Zweck, Code und Ergebnis (nur selbst gebaute)
  3. Wie man einen Mod vor der Installation prüft
- **FAQ:** Wo finde ich fertige Claude Code Mods? · Kann ich Mods im Team teilen?

## Reihenfolge

1. Artikel 1 (höchste Nachfrage, klarer How-to-Bedarf)
2. Artikel 3 als Erweiterung des bestehenden Artikels (geringster Aufwand)
3. Artikel 2 (braucht Tests mit drei Werkzeugen)

## Erfolg messen

Nach 4–6 Wochen in der Search Console unter Leistung nach den Ziel-Suchanfragen filtern
und Position, Impressionen und Klicks mit den Werten oben vergleichen. In GA4 auf die
Quellen `chatgpt.com`, `perplexity.ai` und `bing / organic` achten.
