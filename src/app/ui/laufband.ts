import { Component, ChangeDetectionStrategy, input } from '@angular/core';

/**
 * Laufband: eine Zeile großer Wörter, die langsam durchläuft. Die Wörter stehen an anderer
 * Stelle der Seite als Text; das Band ist Zierde und für Vorleseprogramme ausgeblendet.
 */
@Component({
  selector: 'app-laufband',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="band" aria-hidden="true">
      <div class="band__spur">
        @for (runde of [0, 1]; track runde) {
          <ul class="band__reihe">
            @for (w of worte(); track w; let i = $index) {
              <li class="band__wort" [class.ist-kontur]="i % 2 === 1">{{ w }}</li>
            }
          </ul>
        }
      </div>
    </div>
  `,
  styles: [
    `
      @use 'styles/tokens' as *;
      :host { display: block; }
      .band { overflow: hidden; padding-block: clamp(20px, 3vw, 44px); border-block: $strich-regel solid $linie; }
      .band__spur { display: flex; width: max-content; }
      .band__reihe { display: flex; align-items: center; flex: none; }
      .band__wort {
        display: flex; align-items: center; white-space: nowrap;
        font-family: $display; font-weight: 650;
        font-size: clamp(44px, 8.4vw, 132px); line-height: 1; letter-spacing: -0.045em;
      }
      .band__wort::after {
        content: ''; width: 0.16em; height: 0.16em; margin-inline: 0.32em; border-radius: 50%;
        background: $petrol; flex: none;
      }
      /* Jedes zweite Wort nur als Kontur: Rhythmus ohne zweite Farbe */
      /* Füllung in Grundfarbe über der Kontur, damit überlappende Glyphenteile keine Innenlinien zeigen */
      .band__wort.ist-kontur { color: $papier; -webkit-text-stroke: 3px $tusche-2; paint-order: stroke fill; }
      @media (prefers-reduced-motion: no-preference) {
        .band__spur { animation: laufen 46s linear infinite; }
        .band:hover .band__spur { animation-play-state: paused; }
      }
      @keyframes laufen { to { transform: translateX(-50%); } }
    `,
  ],
})
export class LaufbandComponent {
  readonly worte = input.required<string[]>();
}
