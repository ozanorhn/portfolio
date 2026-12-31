import { Component, ChangeDetectionStrategy, input } from '@angular/core';

export type Motiv =
  'seo-agent' | 'aca' | 'mcp' | 'rechnung' | 'betrieb' | 'rag' | 'monitoring' | 'pocket';

/**
 * Individuelle Systemszene je Projekt: inline-SVG mit ruhiger Bewegung. Jede Szene zeigt
 * nur Bausteine, die in der Fallstudie als HTML-Text beschrieben sind; die Grafik selbst
 * ist ergänzend und trägt eine Kurzbeschreibung für Screenreader.
 * Bewegung: ein Umlauf je Szene. Ein Impuls läuft die Strecke ab, die Stationen reagieren in
 * der Reihenfolge des Ablaufs; bei reduzierter Bewegung steht das fertige Bild.
 */
@Component({
  selector: 'app-system-visual',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-motiv]': 'motiv()', '[class.sv--kompakt]': 'kompakt()' },
  template: `
    <svg
      class="sv"
      viewBox="0 0 480 300"
      role="img"
      [attr.aria-label]="alt()"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect class="sv__grund" x="0.5" y="0.5" width="479" height="299" rx="6" />
      @switch (motiv()) {
        @case ('seo-agent') {
          <text class="t tm" x="28" y="34">MCP-TOOLS</text>
          @for (w of ['SUCHDATEN', 'RANKINGS', 'CRAWL']; track w; let i = $index) {
            <rect class="k re" x="28" [attr.y]="48 + i * 44" width="104" height="30" rx="4" [style.--p]="i * 0.25" />
            <text class="t" x="40" [attr.y]="67 + i * 44">{{ w }}</text>
            <path class="l"
              [attr.d]="'M132 ' + (63 + i * 44) + ' C 170 ' + (63 + i * 44) + ', 180 120, 212 120'"
            />
            <path class="imp" pathLength="100" [style.--p]="0.4 + i * 0.25"
              [attr.d]="'M132 ' + (63 + i * 44) + ' C 170 ' + (63 + i * 44) + ', 180 120, 212 120'"
            />
          }
          <circle class="ka stoss" cx="240" cy="120" r="30" style="--p: 1.9" />
          <text class="t tw" x="240" y="124" text-anchor="middle">AGENT</text>
          <text class="t tm" x="352" y="34">FACHROLLEN</text>
          @for (r of ['STRATEGIE', 'ONPAGE', 'TECHNIK', 'KI-SICHT']; track r; let i = $index) {
            <path class="l"
              [attr.d]="'M270 120 C 300 120, 310 ' + (60 + i * 34) + ', 352 ' + (60 + i * 34)"
            />
            <path class="imp" pathLength="100" [style.--p]="2.3 + i * 0.2"
              [attr.d]="'M270 120 C 300 120, 310 ' + (60 + i * 34) + ', 352 ' + (60 + i * 34)"
            />
            <rect class="k re" x="352" [attr.y]="47 + i * 34" width="100" height="26" rx="13" [style.--p]="3.5 + i * 0.2" />
            <text class="t" x="402" [attr.y]="64 + i * 34" text-anchor="middle">{{ r }}</text>
          }
          <path class="l" d="M402 177 V 215 H 290" />
          <path class="imp" pathLength="100" d="M402 177 V 215 H 290" style="--p: 4.6" />
          <rect class="k re" x="190" y="200" width="100" height="30" rx="4" style="--p: 5.8" />
          <text class="t" x="240" y="219" text-anchor="middle">KRITIK</text>
          <path class="l" d="M190 215 H 150" />
          <path class="imp" pathLength="100" d="M190 215 H 150" style="--p: 6.2" />
          <rect class="k re" x="50" y="200" width="100" height="30" rx="4" style="--p: 7.3" />
          <text class="t" x="100" y="219" text-anchor="middle">ERGEBNIS</text>
          <rect class="ka an" x="96" y="246" width="8" height="30" style="--p: 7.8" />
          <text class="t" x="116" y="266">FREIGABE · MENSCH</text>
        }
        @case ('aca') {
          <rect class="k re" x="24" y="118" width="112" height="64" rx="6" />
          <text class="t tm" x="36" y="138">KAUFFRAGE</text>
          <rect class="b" x="36" y="148" width="86" height="5" rx="2" />
          <rect class="b" x="36" y="160" width="62" height="5" rx="2" />
          @for (m of ['CHATGPT', 'GEMINI', 'PERPLEXITY']; track m; let i = $index) {
            <path class="l"
              [attr.d]="'M136 150 C 170 150, 170 ' + (58 + i * 92) + ', 200 ' + (58 + i * 92)"
            />
            <path class="imp" pathLength="100" [style.--p]="0.5 + i * 0.25"
              [attr.d]="'M136 150 C 170 150, 170 ' + (58 + i * 92) + ', 200 ' + (58 + i * 92)"
            />
            <rect class="k re" x="200" [attr.y]="30 + i * 92" width="128" height="62" rx="6" [style.--p]="1.7 + i * 0.25" />
            <text class="t tm" x="212" [attr.y]="48 + i * 92">{{ m }}</text>
            <rect class="b" x="212" [attr.y]="58 + i * 92" width="96" height="5" rx="2" />
            <rect class="b" x="212" [attr.y]="69 + i * 92" width="70" height="5" rx="2" />
            <rect
              class="ka an"
              [style.--p]="2.4 + i * 0.3"
              [attr.x]="250 - i * 20"
              [attr.y]="57 + i * 92 + (i === 1 ? 11 : 0)"
              width="30"
              height="7"
              rx="2"
            />
            <path class="l"
              [attr.d]="'M328 ' + (61 + i * 92) + ' C 352 ' + (61 + i * 92) + ', 350 150, 372 150'"
            />
            <path class="imp" pathLength="100" [style.--p]="3.4 + i * 0.25"
              [attr.d]="'M328 ' + (61 + i * 92) + ' C 352 ' + (61 + i * 92) + ', 350 150, 372 150'"
            />
          }
          <rect class="k re" x="372" y="104" width="84" height="92" rx="6" style="--p: 4.9" />
          <text class="t tm" x="384" y="122">AUSWERTUNG</text>
          @for (h of [34, 22, 46, 16]; track $index; let i = $index) {
            <rect
              class="ka saeule"
              [style.--p]="5.1 + i * 0.2"
              [attr.x]="386 + i * 16"
              [attr.y]="184 - h"
              width="10"
              [attr.height]="h"
              rx="1"
            />
          }
          <rect
            class="k"
            x="384"
            y="214"
            width="62"
            height="44"
            rx="3"
            transform="rotate(-6 415 236)"
          />
          <rect class="k re" x="384" y="214" width="62" height="44" rx="3" style="--p: 6.6" />
          <text class="t" x="415" y="240" text-anchor="middle">DECK</text>
        }
        @case ('mcp') {
          <circle class="k re" cx="50" cy="96" r="24" />
          <text class="t" x="50" y="100" text-anchor="middle">AGENT</text>
          <path class="l" d="M74 96 H 132" />
          <path class="imp" pathLength="100" d="M74 96 H 132" style="--p: 0.4" />
          <rect class="k re" x="132" y="76" width="70" height="40" rx="6" style="--p: 1.6" />
          <path class="l" d="M157 92 v-6 a10 10 0 0 1 20 0 v6" />
          <rect class="ka an" x="153" y="92" width="28" height="16" rx="3" style="--p: 1.6" />
          <text class="t tm" x="167" y="134" text-anchor="middle">OAUTH</text>
          <path class="l" d="M202 96 H 252" />
          <path class="imp" pathLength="100" d="M202 96 H 252" style="--p: 2" />
          <rect class="k re" x="252" y="64" width="110" height="64" rx="6" style="--p: 3.2" />
          <text class="t tm" x="264" y="82">MCP-SERVER</text>
          @for (i of [0, 1, 2]; track i) {
            <rect
              class="b"
              x="264"
              [attr.y]="92 + i * 10"
              [attr.width]="70 - i * 14"
              height="5"
              rx="2"
            />
          }
          <path class="l" d="M307 128 V 148 H 115 V 168" />
          <path class="imp" pathLength="100" d="M307 128 V 148 H 115 V 168" style="--p: 3.5" />
          <rect class="k re" x="40" y="168" width="150" height="96" rx="6" style="--p: 4.8" />
          <text class="t tm" x="52" y="186">VORSCHAU</text>
          <text class="t plus" x="52" y="206">+ projekt/compose</text>
          <text class="t plus" x="52" y="224">+ route /demo</text>
          <text class="t minus" x="52" y="242">− alter dienst</text>
          <path class="l" d="M190 216 H 236" />
          <path class="imp" pathLength="100" d="M190 216 H 236" style="--p: 5.2" />
          <g class="schranke" style="--p: 6.2"><rect class="ka" x="236" y="186" width="8" height="64" rx="2" /></g>
          <circle class="k re" cx="276" cy="216" r="18" style="--p: 6.2" />
          <path class="l" d="M268 216 a8 8 0 0 1 16 0 M264 220 a12 12 0 0 1 24 0 M272 216 v6" />
          <text class="t tm" x="276" y="250" text-anchor="middle">PASSKEY</text>
          <path class="l" d="M294 216 H 330" />
          <path class="imp" pathLength="100" d="M294 216 H 330" style="--p: 6.8" />
          @for (c of [0, 1, 2]; track c) {
            @for (r of [0, 1]; track r) {
              <rect
                class="k re"
                [attr.x]="330 + c * 42"
                [attr.y]="182 + r * 38"
                width="36"
                height="30"
                rx="3"
                [style.--p]="7.8 + (c * 2 + r) * 0.15"
              />
            }
          }
          <text class="t tm" x="330" y="270">CONTAINER</text>
        }
        @case ('rechnung') {
          <rect class="k" x="28" y="40" width="104" height="136" rx="4" />
          <text class="t tm" x="40" y="60">PDF</text>
          @for (i of [0, 1, 2, 3, 4, 5, 6]; track i) {
            <rect
              class="b"
              x="40"
              [attr.y]="72 + i * 14"
              [attr.width]="i % 3 === 2 ? 52 : 78"
              height="5"
              rx="2"
            />
          }
          <rect class="ka scan" x="30" y="70" width="100" height="2" />
          <path class="l" d="M132 108 H 172" />
          <path class="imp" pathLength="100" d="M132 108 H 172" style="--p: 2.2" />
          <rect class="k re" x="172" y="40" width="150" height="136" rx="4" style="--p: 3.3" />
          <text class="t tm" x="184" y="60">JSON-SCHEMA</text>
          @for (f of ['nummer', 'monat', 'positionen', 'netto']; track f; let i = $index) {
            <text class="t" x="184" [attr.y]="84 + i * 22">"{{ f }}":</text>
            <rect
              class="ka an"
              x="284"
              [attr.y]="76 + i * 22"
              [attr.width]="i === 2 ? 28 : 24"
              height="9"
              rx="2"
              [style.--p]="3.6 + i * 0.35"
            />
          }
          <path class="l" d="M322 108 H 352" />
          <path class="imp" pathLength="100" d="M322 108 H 352" style="--p: 5" />
          <rect class="k re" x="352" y="40" width="104" height="136" rx="4" style="--p: 6.1" />
          <text class="t tm" x="364" y="60">REGELN</text>
          @for (r of ['SUMME', 'DUPLIKAT', 'MONAT']; track r; let i = $index) {
            <circle
              class="ka an"
              cx="372"
              [attr.cy]="84 + i * 28"
              r="7"
              [style.--p]="6.3 + i * 0.35"
            />
            <text class="t" x="386" [attr.y]="88 + i * 28">{{ r }}</text>
          }
          <path class="l" d="M404 176 V 206" />
          <path class="imp" pathLength="100" d="M404 176 V 206" style="--p: 7.4" />
          <rect class="k" x="236" y="206" width="220" height="62" rx="6" />
          <text class="t tm" x="250" y="226">VORSCHLAG · ZUORDNUNG</text>
          <rect class="b" x="250" y="236" width="110" height="5" rx="2" />
          <rect class="ka stoss" x="372" y="230" width="72" height="24" rx="12" style="--p: 8.5" />
          <text class="t tw" x="408" y="246" text-anchor="middle">FREIGEBEN</text>
          <rect class="k" x="28" y="206" width="180" height="62" rx="6" />
          <text class="t tm" x="40" y="226">UNKLAR</text>
          <text class="t" x="40" y="250">→ ZUR PRÜFUNG</text>
        }
        @case ('betrieb') {
          @for (s of dienste; track s; let i = $index) {
            <rect
              class="k"
              [attr.x]="28 + (i % 3) * 112"
              [attr.y]="36 + floor(i / 3) * 84"
              width="100"
              height="68"
              rx="6"
            />
            <circle
              [attr.class]="i === 4 ? 'stoer' : 'ok-dot'"
              [attr.cx]="44 + (i % 3) * 112"
              [attr.cy]="54 + floor(i / 3) * 84"
              r="5"
            />
            <text class="t" [attr.x]="56 + (i % 3) * 112" [attr.y]="58 + floor(i / 3) * 84">
              {{ s }}
            </text>
            <rect
              class="b"
              [attr.x]="40 + (i % 3) * 112"
              [attr.y]="76 + floor(i / 3) * 84"
              [attr.width]="62 - (i % 2) * 18"
              height="5"
              rx="2"
            />
          }
          <path class="l" d="M178 188 V 236 H 238" />
          <path class="imp alarm" pathLength="100" d="M178 188 V 236 H 238" style="--p: 2.4" />
          <rect class="k" x="370" y="36" width="88" height="152" rx="6" />
          <text class="t tm" x="382" y="56">ZUGANG</text>
          <path class="l" d="M396 92 v-10 a18 18 0 0 1 36 0 v10" />
          <rect class="ka" x="388" y="92" width="52" height="34" rx="4" />
          <text class="t" x="382" y="150">VPN</text>
          <text class="t" x="382" y="170">FESTE IP</text>
          <rect class="k re" x="28" y="208" width="210" height="56" rx="6" style="--p: 3.6" />
          <text class="t tm" x="40" y="228">FEHLER-WORKFLOW</text>
          <text class="t" x="40" y="248">EIN PFAD FÜR ALLE</text>
          <path class="l" d="M238 236 H 370" />
          <path class="imp alarm" pathLength="100" d="M238 236 H 370" style="--p: 4" />
          <rect class="k re" x="370" y="208" width="88" height="56" rx="6" style="--p: 5.2" />
          <text class="t tm" x="382" y="228">ALERT</text>
          <text class="t" x="382" y="248">KANAL</text>
        }
        @case ('rag') {
          @for (i of [0, 1, 2]; track i) {
            <rect
              class="k"
              [attr.x]="28 + i * 8"
              [attr.y]="70 + i * 8"
              width="76"
              height="96"
              rx="3"
            />
          }
          <text class="t tm" x="28" y="56">DOKUMENTE</text>
          <path class="l" d="M120 128 H 156" />
          <path class="imp" pathLength="100" d="M120 128 H 156" style="--p: 0.3" />
          @for (i of [0, 1, 2, 3, 4]; track i) {
            <rect class="k re" x="156" [attr.y]="74 + i * 22" width="56" height="14" rx="2" [style.--p]="1.4 + i * 0.18" />
          }
          <text class="t tm" x="156" y="56">CHUNKS</text>
          <path class="l" d="M212 128 H 248" />
          <path class="imp" pathLength="100" d="M212 128 H 248" style="--p: 2.6" />
          <rect class="k re" x="248" y="40" width="204" height="176" rx="6" style="--p: 3.7" />
          <text class="t tm" x="260" y="58">VEKTORRAUM</text>
          @for (p of punkte; track $index) {
            <circle
              [attr.class]="p[2] ? 'ka an' : 'b'"
              [style.--p]="4.6"
              [attr.cx]="p[0]"
              [attr.cy]="p[1]"
              [attr.r]="p[2] ? 5 : 3.5"
            />
          }
          <circle class="ring" cx="350" cy="122" r="32" style="--p: 4" />
          <path class="l" d="M350 216 V 246" />
          <path class="imp" pathLength="100" d="M350 216 V 246" style="--p: 5.8" />
          <rect class="k re" x="284" y="246" width="132" height="32" rx="16" style="--p: 6.9" />
          <text class="t" x="350" y="266" text-anchor="middle">MCP-TOOL · LESEND</text>
        }
        @case ('monitoring') {
          <text class="t tm" x="28" y="36">FÜNF DATENQUELLEN · TÄGLICH</text>
          <path class="l" d="M28 250 H 452" />
          @for (k of kurven; track $index; let i = $index) {
            <path [attr.class]="'kurve k' + i" [attr.d]="k" />
          }
          <rect
            class="ka stoss"
            style="--p: 4.4"
            x="300"
            y="96"
            width="12"
            height="12"
            transform="rotate(45 306 102)"
          />
          <rect class="k re" x="324" y="48" width="128" height="52" rx="6" style="--p: 4.9" />
          <text class="t tm" x="336" y="68">ANALYSE-AGENT</text>
          <text class="t" x="336" y="88">MASSNAHME · PRIO</text>
        }
        @case ('pocket') {
          <rect class="k" x="40" y="60" width="96" height="176" rx="18" />
          <circle class="ka" cx="88" cy="206" r="12" />
          @for (i of [0, 1, 2, 3, 4, 5, 6]; track i) {
            <rect
              class="ka welle"
              [attr.x]="56 + i * 9"
              y="110"
              width="5"
              height="60"
              rx="2"
              [style.animation-delay]="i * 0.12 + 's'"
            />
          }
          <path class="l" d="M136 148 H 214" />
          <path class="imp" pathLength="100" d="M136 148 H 214" style="--p: 1" />
          <text class="t tm" x="150" y="138">AUDIO</text>
          <rect class="k re" x="214" y="96" width="112" height="104" rx="6" style="--p: 2.1" />
          <text class="t tm" x="226" y="116">SERVER</text>
          <text class="t" x="226" y="140">STT · AGENT</text>
          <text class="t" x="226" y="160">TTS</text>
          @for (w of ['AUFGABEN', 'NOTIZEN', 'KALENDER']; track w; let i = $index) {
            <path class="l"
              [attr.d]="'M326 148 C 350 148, 350 ' + (92 + i * 56) + ', 368 ' + (92 + i * 56)"
            />
            <path class="imp" pathLength="100" [style.--p]="3 + i * 0.3"
              [attr.d]="'M326 148 C 350 148, 350 ' + (92 + i * 56) + ', 368 ' + (92 + i * 56)"
            />
            <rect class="k re" x="368" [attr.y]="78 + i * 56" width="88" height="28" rx="14" [style.--p]="4.1 + i * 0.3" />
            <text class="t" x="412" [attr.y]="96 + i * 56" text-anchor="middle">{{ w }}</text>
          }
          <text class="t tm" x="368" y="64">MCP</text>
        }
      }
    </svg>
  `,
  styles: [
    `
      @use 'styles/tokens' as *;
      :host {
        display: block;
        --a: var(--akz-petrol);
      }
      :host([data-motiv='seo-agent']) {
        --a: var(--akz-indigo);
      }
      :host([data-motiv='aca']) {
        --a: var(--akz-bernstein);
      }
      :host([data-motiv='mcp']) {
        --a: var(--akz-himmel);
      }
      :host([data-motiv='rechnung']) {
        --a: var(--akz-koralle);
      }
      :host([data-motiv='betrieb']) {
        --a: var(--akz-salbei);
      }
      :host([data-motiv='monitoring']) {
        --a: var(--akz-himmel);
      }
      :host([data-motiv='pocket']) {
        --a: var(--akz-bernstein);
      }
      .sv {
        width: 100%;
        height: auto;
        display: block;
      }
      .sv__grund {
        fill: var(--flaeche);
        stroke: var(--linie);
        stroke-width: 1;
      }
      .k {
        fill: var(--papier);
        stroke: var(--tusche);
        stroke-width: 1;
      }
      .ka {
        fill: var(--a);
      }
      .b {
        fill: var(--linie);
      }
      .l {
        fill: none;
        stroke: var(--tusche-2);
        stroke-width: 1;
      }
      /* Impuls: ein kurzes helles Stück, das die Strecke einmal je Umlauf durchläuft. */
      .imp {
        fill: none;
        stroke: var(--a);
        stroke-width: 2.2;
        stroke-linecap: round;
        stroke-dasharray: 14 100;
        stroke-dashoffset: 14;
        opacity: 0;
      }
      .t {
        font-family: $mono;
        font-size: 10.5px;
        letter-spacing: 0.04em;
        fill: var(--tusche);
      }
      .tm {
        fill: var(--tusche-2);
        font-size: 9.5px;
        letter-spacing: 0.1em;
      }
      .tw {
        fill: var(--flaeche);
        font-weight: 600;
      }
      .plus {
        fill: var(--stand-ein);
      }
      .minus {
        fill: var(--akz-koralle);
      }
      .d {
        fill: var(--a);
      }
      /* Ein Umlauf dauert --u. Die Phase --p (in Schritten von --s) legt fest, wann ein Teil an der Reihe ist. */
      :host {
        --u: 9.6s;
        --s: 0.72s;
      }
      .imp,
      .re,
      .an,
      .stoss,
      .saeule,
      .ring,
      .schranke {
        animation-duration: var(--u);
        animation-iteration-count: infinite;
        animation-delay: calc(var(--p, 0) * var(--s));
      }
      .imp {
        animation-name: sv-impuls;
        animation-timing-function: cubic-bezier(0.5, 0, 0.3, 1);
      }
      .re {
        animation-name: sv-re;
        animation-timing-function: ease-out;
      }
      .an {
        opacity: 0.28;
        animation-name: sv-an;
        animation-timing-function: ease-out;
      }
      .stoss,
      .saeule {
        transform-box: fill-box;
        transform-origin: center;
        animation-name: sv-stoss;
        animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
      }
      .saeule {
        transform-origin: 50% 100%;
        animation-name: sv-saeule;
      }
      .scan {
        animation: sv-scan var(--u) cubic-bezier(0.5, 0, 0.3, 1) infinite;
      }
      .schranke {
        animation-name: sv-schranke;
        animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
        transform-box: fill-box;
        /* Die Schranke zieht sich nach oben zurück, wenn die Freigabe da ist */
        transform-origin: 50% 0%;
      }
      .welle {
        animation: sv-welle 1.4s ease-in-out infinite alternate;
        transform-box: fill-box;
        transform-origin: center;
      }
      .ok-dot {
        fill: var(--stand-ein);
      }
      .stoer {
        fill: var(--stand-ein);
        animation: sv-stoer var(--u) steps(1) infinite;
      }
      .alarm {
        stroke: var(--akz-koralle);
      }
      .alarm-d {
        fill: var(--akz-koralle);
      }
      .ring {
        fill: none;
        stroke: var(--a);
        stroke-width: 1;
        stroke-dasharray: 2 4;
        opacity: 0;
        animation-name: sv-ring;
        animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
        transform-box: fill-box;
        transform-origin: center;
      }
      .kurve {
        fill: none;
        stroke-width: 1.6;
        stroke-dasharray: 600;
        stroke-dashoffset: 600;
        animation: sv-zeichnen var(--u) cubic-bezier(0.5, 0, 0.3, 1) infinite;
      }
      .k0 {
        stroke: var(--akz-himmel);
      }
      .k1 {
        stroke: var(--akz-petrol);
        animation-delay: 0.3s;
      }
      .k2 {
        stroke: var(--akz-bernstein);
        animation-delay: 0.6s;
      }
      .k3 {
        stroke: var(--akz-indigo);
        animation-delay: 0.9s;
      }
      .k4 {
        stroke: var(--akz-koralle);
        animation-delay: 1.2s;
      }
      @keyframes sv-impuls {
        0% { stroke-dashoffset: 14; opacity: 1; }
        11% { stroke-dashoffset: -100; opacity: 1; }
        11.01%, 100% { stroke-dashoffset: -100; opacity: 0; }
      }
      /* Eine Station nimmt den Impuls an: Rand in Akzentfarbe, dann zurück */
      @keyframes sv-re {
        0% { stroke: var(--a); stroke-width: 2.4; }
        16%, 100% { stroke: var(--tusche); stroke-width: 1; }
      }
      @keyframes sv-an {
        0% { opacity: 0.28; }
        4%, 58% { opacity: 1; }
        72%, 100% { opacity: 0.28; }
      }
      @keyframes sv-stoss {
        0% { transform: scale(1); }
        3% { transform: scale(1.14); }
        14%, 100% { transform: scale(1); }
      }
      @keyframes sv-saeule {
        0% { transform: scaleY(0.2); }
        9%, 100% { transform: scaleY(1); }
      }
      @keyframes sv-ring {
        0% { opacity: 0; transform: scale(0.3); }
        8%, 55% { opacity: 1; transform: scale(1); }
        68%, 100% { opacity: 0; transform: scale(1); }
      }
      /* Der Lesestrich fährt einmal über das Dokument und verschwindet */
      @keyframes sv-scan {
        0% { transform: translateY(0); opacity: 1; }
        20% { transform: translateY(96px); opacity: 1; }
        24%, 100% { transform: translateY(96px); opacity: 0; }
      }
      @keyframes sv-schranke {
        0% { transform: scaleY(1); }
        6%, 30% { transform: scaleY(0.12); }
        40%, 100% { transform: scaleY(1); }
      }
      @keyframes sv-welle {
        from { transform: scaleY(0.3); }
        to { transform: scaleY(1); }
      }
      /* Ein Dienst fällt aus, der Fehlerpfad meldet es, danach läuft er wieder */
      @keyframes sv-stoer {
        0%, 14% { fill: var(--stand-ein); }
        15%, 62% { fill: var(--a); }
        63%, 100% { fill: var(--stand-ein); }
      }
      @keyframes sv-zeichnen {
        0% { stroke-dashoffset: 600; opacity: 1; }
        32%, 82% { stroke-dashoffset: 0; opacity: 1; }
        92%, 100% { stroke-dashoffset: 0; opacity: 0; }
      }
      /* Ohne Bewegung steht das fertige Bild: alle Stationen an, keine Impulse */
      @media (prefers-reduced-motion: reduce) {
        .imp, .re, .an, .stoss, .saeule, .ring, .scan, .schranke, .welle, .stoer, .kurve {
          animation: none !important;
        }
        .an, .ring { opacity: 1; }
        .imp, .scan { opacity: 0; }
        .kurve { stroke-dashoffset: 0; }
      }
    `,
  ],
})
export class SystemVisualComponent {
  readonly motiv = input.required<Motiv>();
  readonly alt = input.required<string>();
  readonly kompakt = input(false);

  readonly floor = Math.floor;
  readonly dienste = ['N8N', 'DATENBANK', 'BACKUP', 'PROXY', 'WORKFLOW', 'MONITOR'];
  /** Punkte im Vektorraum; das dritte Feld markiert die Treffer nahe der Anfrage. */
  readonly punkte: [number, number, boolean][] = [
    [272, 84, false],
    [298, 182, false],
    [320, 74, false],
    [338, 118, true],
    [362, 140, true],
    [356, 104, true],
    [390, 186, false],
    [412, 80, false],
    [430, 150, false],
    [284, 132, false],
    [404, 118, false],
    [328, 196, false],
    [374, 70, false],
    [432, 196, false],
  ];
  readonly kurven = [
    'M28 200 C 90 190, 140 150, 200 160 S 300 120, 452 110',
    'M28 220 C 100 214, 160 200, 230 206 S 340 170, 452 176',
    'M28 170 C 80 176, 150 196, 210 184 S 320 140, 452 150',
    'M28 236 C 120 232, 200 226, 270 214 S 380 206, 452 198',
    'M28 186 C 70 160, 130 168, 190 140 S 300 100, 452 90',
  ];
}
