import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GRUPPEN_TITEL, REIFE_TITEL, type Reife, type Work } from '../data/works';

interface Gruppe {
  key: Work['gruppe'];
  titel: string;
  werke: Work[];
}

/** Stufen der Reifeskala von links nach rechts. */
const STUFEN: Reife[] = ['pausiert', 'prototyp', 'test', 'produktiv'];

/** Position auf der Reifeskala, 1 bis 4. Abgeschlossene Ausbildungsprojekte stehen nicht auf der Skala. */
export function stufe(reife: Reife): number {
  return STUFEN.indexOf(reife) + 1;
}

/**
 * Projektliste als Verzeichnis, nach Herkunft gruppiert. Rechts neben jeder Zeile steht die
 * Reifeskala: eine Linie bis zur erreichten Stufe. So ist auf einen Blick sichtbar, was im
 * Einsatz ist und was ein Prototyp blieb. Auf schmalen Geräten steht der Reifegrad als Wort.
 */
@Component({
  selector: 'app-projekt-liste',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (g of gruppen(); track g.key) {
      <section class="pl" [class.pl--leise]="g.key === 'ausbildung'">
        <header class="pl__kopf">
          @if (gruppen().length > 1) {
            <h2 class="untertitel">{{ g.titel }}</h2>
          } @else {
            <span></span>
          }
          @if (g.key !== 'ausbildung') {
            <ol class="pl__skala" aria-hidden="true">
              @for (s of stufen; track s) { <li>{{ reifeTitel[s] }}</li> }
            </ol>
          }
        </header>
        <ul class="pl__liste">
          @for (w of g.werke; track w.slug) {
            <li>
              <a class="pl__zeile" [routerLink]="['/projekte', w.slug]">
                <span class="pl__nr">{{ w.nr }}</span>
                <span class="pl__haupt">
                  <h3 class="pl__titel">{{ w.titel }}</h3>
                  <span class="pl__lede">{{ w.lede }}</span>
                  <span class="pl__eintrag">{{ w.kicker }}</span>
                  <span class="pl__kontext">
                    <span class="reife" [attr.data-reife]="w.reife">{{ reifeTitel[w.reife] }}</span>
                    <span>{{ w.kontext }}</span>
                  </span>
                </span>
                @if (g.key !== 'ausbildung') {
                  <span class="pl__spur" aria-hidden="true" [attr.data-reife]="w.reife" [style.--stufe]="stufe(w.reife)">
                    <span class="pl__linie"></span>
                    <span class="pl__punkt"></span>
                  </span>
                }
              </a>
            </li>
          }
        </ul>
      </section>
    }
  `,
  styles: [
    `
      @use 'styles/tokens' as *;
      $spur: clamp(300px, 30vw, 400px);

      .pl + .pl { margin-top: clamp(56px, 6vw, 96px); }
      .pl__kopf {
        display: grid; grid-template-columns: minmax(0, 1fr) $spur;
        column-gap: clamp(24px, 4vw, 64px); align-items: end;
        padding-bottom: $s4; border-bottom: $strich-stark solid $tusche;
      }
      .pl__skala {
        display: grid; grid-template-columns: repeat(4, 1fr);
        font-size: 13px; font-weight: 500; line-height: 1.25; color: $tusche-2; text-align: center;
      }
      .pl__zeile {
        display: grid;
        grid-template-columns: 2.6rem minmax(0, 1fr) $spur;
        column-gap: clamp(14px, 2vw, 28px);
        align-items: stretch;
        border-bottom: $strich-regel solid $linie;
        transition: background-color 140ms linear;
      }
      .pl__nr, .pl__haupt { padding-block: clamp(20px, 2.2vw, 30px); }
      .pl__nr {
        font-family: $mono; font-size: 13px; color: $tusche-2;
        padding-top: calc(clamp(20px, 2.2vw, 30px) + 0.55em); font-variant-numeric: tabular-nums;
      }
      .pl__titel {
        font-family: $display; font-weight: 650; letter-spacing: -0.022em;
        font-size: clamp(23px, 2.3vw, 32px); line-height: 1.1; text-wrap: balance;
        transition: color 140ms linear;
      }
      .pl__lede {
        display: block; margin-top: $s2; max-width: 56ch;
        color: $tusche-2; font-size: 16.5px; line-height: 1.5;
      }
      .pl__eintrag {
        display: block; margin-top: $s3;
        font-family: $mono; font-size: 13px; color: $akzent;
      }
      .pl__kontext {
        display: flex; flex-wrap: wrap; gap: 2px $s4; margin-top: 6px;
        font-size: 14.5px; color: $tusche-2;
      }
      /* Der Reifegrad steht breit als Skala daneben und schmal als Wort in der Zeile */
      .pl__kontext .reife { display: none; }
      .pl--leise .pl__kontext .reife { display: inline-flex; }

      /* ─── Reifeskala: vier Stufen, Linie bis zur erreichten ───────── */
      .pl__spur {
        position: relative;
        margin-left: clamp(10px, 2vw, 36px);
        background-image: linear-gradient(to right, transparent calc(50% - 0.5px), var(--raster) calc(50% - 0.5px), var(--raster) calc(50% + 0.5px), transparent calc(50% + 0.5px));
        background-size: 25% 100%;
      }
      .pl__linie, .pl__punkt { position: absolute; top: 50%; }
      .pl__linie {
        left: 0; height: 2px; margin-top: -1px;
        width: calc((var(--stufe) - 0.5) * 25%);
        background: $akzent;
        transform-origin: left center;
      }
      .pl__punkt {
        left: calc((var(--stufe) - 0.5) * 25%);
        width: 13px; height: 13px; margin: -6.5px 0 0 -6.5px; border-radius: 50%;
        background: $akzent; box-shadow: 0 0 0 4px var(--papier);
        transition: transform 220ms $aus, box-shadow 140ms linear;
      }
      /* Gebaut, aber nicht eingeschaltet: offener Punkt, keine Linie */
      .pl__spur[data-reife='pausiert'] .pl__linie { display: none; }
      .pl__spur[data-reife='pausiert'] .pl__punkt {
        background: var(--papier); border: 2px solid $tusche-2;
      }
      /* Noch nicht im Einsatz: die Linie ist gestrichelt */
      .pl__spur[data-reife='prototyp'] .pl__linie,
      .pl__spur[data-reife='test'] .pl__linie {
        background: repeating-linear-gradient(to right, $akzent 0 6px, transparent 6px 11px);
      }

      .pl__zeile:hover { background: $papier-tief; }
      .pl__zeile:hover .pl__titel, .pl__zeile:focus-visible .pl__titel { color: $akzent; }
      .pl__zeile:hover .pl__punkt { transform: scale(1.3); box-shadow: 0 0 0 4px var(--papier-tief); }

      /* Die Linien zeichnen sich, wenn die Zeile ins Bild kommt */
      @supports (animation-timeline: view()) {
        @media (prefers-reduced-motion: no-preference) {
          .pl__linie {
            animation: pl-zeichnen linear both;
            animation-timeline: view();
            animation-range: entry 0% cover 12%;
          }
        }
      }
      @keyframes pl-zeichnen { from { transform: scaleX(0); } to { transform: scaleX(1); } }
      @media (prefers-reduced-motion: reduce) {
        .pl__zeile:hover .pl__punkt { transform: none; }
      }

      /* Ausbildungsprojekte: kleinerer Grad, keine Skala */
      .pl--leise .pl__kopf { grid-template-columns: minmax(0, 1fr); border-bottom-width: $strich-regel; }
      .pl--leise .pl__zeile { grid-template-columns: 2.6rem minmax(0, 1fr); }
      .pl--leise .pl__titel { font-size: clamp(19px, 1.7vw, 23px); }
      .pl--leise .pl__nr, .pl--leise .pl__haupt { padding-block: clamp(14px, 1.5vw, 20px); }
      .pl--leise .pl__nr { padding-top: calc(clamp(14px, 1.5vw, 20px) + 0.35em); }
      .pl--leise .pl__lede { font-size: 15.5px; }

      @media (max-width: $bp-m) {
        .pl__kopf { grid-template-columns: minmax(0, 1fr); }
        .pl__skala, .pl__spur { display: none; }
        .pl__zeile { grid-template-columns: 2.2rem minmax(0, 1fr); }
        .pl__kontext .reife { display: inline-flex; }
      }
    `,
  ],
})
export class ProjektListeComponent {
  readonly projekte = input.required<Work[]>();
  readonly reifeTitel = REIFE_TITEL;
  readonly stufen = STUFEN;
  readonly stufe = stufe;

  /** Gruppen in Reihenfolge des ersten Auftretens, Werke in Listenreihenfolge. */
  readonly gruppen = computed<Gruppe[]>(() => {
    const out: Gruppe[] = [];
    for (const w of this.projekte()) {
      let g = out.find((x) => x.key === w.gruppe);
      if (!g) {
        g = { key: w.gruppe, titel: GRUPPEN_TITEL[w.gruppe], werke: [] };
        out.push(g);
      }
      g.werke.push(w);
    }
    return out;
  });
}
