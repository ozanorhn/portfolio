import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { LucideAngularModule, ArrowUpRight } from 'lucide-angular';
import type { Messung } from '../data/works';

/** Breite eines Balkens in Prozent, auf 0 bis 100 begrenzt. Ohne gültiges Maximum bleibt er leer. */
export function anteil(wert: number, max: number): number {
  if (!Number.isFinite(wert) || !Number.isFinite(max) || max <= 0) return 0;
  return Math.min(100, Math.max(0, (wert / max) * 100));
}

/**
 * Messblock einer Fallstudie: Frage, Stichprobe und Stand, Kennzahlen, Balkenreihen und
 * die Liste dessen, was nicht gemessen wurde. Zahlen stehen als Text im Dokument; die Balken
 * sind Beiwerk und für Screenreader ausgeblendet.
 */
@Component({
  selector: 'app-messwerte',
  standalone: true,
  imports: [LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (messung(); as m) {
      <div class="mw">
        <p class="mw__frage">{{ m.frage }}</p>
        <dl class="mw__rahmen">
          <div><dt class="meta">Stichprobe</dt><dd class="eintrag">{{ m.stichprobe }}</dd></div>
          <div><dt class="meta">Stand</dt><dd class="eintrag">{{ m.stand }}</dd></div>
        </dl>

        <dl class="mw__zahlen">
          @for (k of m.kennzahlen; track k.label) {
            <div class="mw__zahl">
              <dt class="meta">{{ k.label }}</dt>
              <dd>
                <span class="mw__wert">{{ k.wert }}</span>
                @if (k.hinweis) { <span class="mw__hinweis">{{ k.hinweis }}</span> }
              </dd>
            </div>
          }
        </dl>

        @for (r of m.reihen ?? []; track r.titel) {
          <figure class="mw__reihe">
            <figcaption class="mw__reihentitel">{{ r.titel }}</figcaption>
            <ul class="mw__balken">
              @for (b of r.balken; track b.label) {
                <li class="mw__zeile" [class.ist-betont]="b.betont">
                  <span class="mw__label">{{ b.label }}</span>
                  <span class="mw__spur" aria-hidden="true">
                    <span class="mw__fuellung" [style.width.%]="breite(b.wert, r.max ?? 100)"></span>
                  </span>
                  <span class="mw__ablesung">{{ b.anzeige ?? b.wert + ' ' + r.einheit }}</span>
                </li>
              }
            </ul>
          </figure>
        }

        @if (m.nichtGemessen?.length) {
          <div class="mw__offen">
            <p class="meta">Nicht gemessen</p>
            <ul>
              @for (n of m.nichtGemessen; track n) { <li>{{ n }}</li> }
            </ul>
          </div>
        }

        @if (m.links?.length) {
          <p class="mw__links">
            @for (l of m.links; track l.href) {
              <a class="aktion" [href]="l.href" target="_blank" rel="noopener noreferrer">
                {{ l.label }}<lucide-icon [img]="IconExtern" [size]="15" [strokeWidth]="2" />
              </a>
            }
          </p>
        }
      </div>
    }
  `,
  styles: [
    `
      @use 'styles/tokens' as *;
      .mw {
        @include millimeter;
        background-color: var(--flaeche);
        border: $strich-regel solid $tusche;
        padding: clamp(20px, 3vw, 40px);
      }
      .mw__frage {
        font-family: $display; font-weight: 600; letter-spacing: -0.015em;
        font-size: clamp(21px, 2vw, 28px); line-height: 1.2; max-width: 34ch; text-wrap: balance;
      }
      .mw__rahmen { display: flex; flex-wrap: wrap; gap: $s2 $s7; margin-top: $s4; }
      .mw__rahmen dd { margin-top: 2px; }

      .mw__zahlen {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr));
        gap: $s5 clamp(20px, 3vw, 48px);
        margin-top: clamp(24px, 3vw, 40px); padding-top: $s5;
        border-top: $strich-stark solid $tusche;
      }
      .mw__wert {
        display: block; margin-top: 4px;
        font-family: $display; font-weight: 650; letter-spacing: -0.03em;
        font-size: clamp(38px, 4.4vw, 64px); line-height: 1;
        font-variant-numeric: tabular-nums; color: $petrol;
      }
      .mw__hinweis { display: block; margin-top: $s2; font-size: 14.5px; line-height: 1.45; color: $tusche-2; }

      .mw__reihe { margin-top: clamp(28px, 3.4vw, 48px); }
      .mw__reihentitel { font-weight: 600; font-size: 16px; }
      .mw__balken { margin-top: $s3; border-top: $strich-regel solid $linie; }
      .mw__zeile {
        display: grid; grid-template-columns: minmax(0, 12rem) minmax(0, 1fr) 6.5rem;
        gap: $s4; align-items: center;
        padding-block: 10px; border-bottom: $strich-regel solid $linie;
        font-size: 15px;
      }
      .mw__spur { display: block; height: 14px; background: $papier-tief; }
      .mw__fuellung {
        display: block; height: 100%; background: $tusche-2; transform-origin: left center;
      }
      .ist-betont .mw__fuellung { background: $petrol; }
      .ist-betont .mw__label { font-weight: 600; }
      .mw__ablesung {
        font-family: $mono; font-size: 13.5px; text-align: right;
        font-variant-numeric: tabular-nums; color: $tusche;
      }
      .ist-betont .mw__ablesung { color: $petrol; font-weight: 500; }

      /* Die Balken wachsen, sobald die Reihe ins Bild kommt. Ohne Unterstützung stehen sie. */
      @supports (animation-timeline: view()) {
        @media (prefers-reduced-motion: no-preference) {
          .mw__fuellung {
            animation: mw-wachsen linear both;
            animation-timeline: view();
            animation-range: entry 10% cover 32%;
          }
        }
      }
      @keyframes mw-wachsen { from { transform: scaleX(0); } to { transform: scaleX(1); } }

      .mw__offen { margin-top: clamp(24px, 3vw, 40px); }
      .mw__offen ul { margin-top: $s2; }
      .mw__offen li {
        padding: 10px 0 10px $s4; font-size: 15.5px; line-height: 1.5; color: $tusche-2;
        border-top: $strich-regel dashed $tusche-2;
      }
      .mw__links { display: flex; flex-wrap: wrap; gap: $s2 $s6; margin-top: $s5; }

      @media (max-width: $bp-s) {
        .mw__zeile { grid-template-columns: minmax(0, 1fr) auto; row-gap: 6px; }
        .mw__spur { grid-column: 1 / -1; grid-row: 2; }
      }
    `,
  ],
})
export class MesswerteComponent {
  readonly messung = input<Messung | undefined>(undefined);
  readonly IconExtern = ArrowUpRight;
  readonly breite = anteil;
}
