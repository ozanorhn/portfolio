import { Component, ChangeDetectionStrategy, input } from '@angular/core';

/** Eine Station der Leitung; `mensch` markiert die Stelle, an der ein Mensch freigibt. */
export interface Station {
  name: string;
  mensch?: boolean;
}

/**
 * Signalleitung: Impulse laufen von der ersten zur letzten Station und halten an der
 * Freigabe an, bis sie weiterdürfen. Reine Zierde zum Ablauf, der im Abschnitt
 * „Arbeitsweise“ in Textform steht; deshalb für Vorleseprogramme ausgeblendet.
 */
@Component({
  selector: 'app-leitung',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="leitung" aria-hidden="true" [style.--n]="stationen().length">
      <span class="leitung__strang"></span>
      <span class="leitung__impuls"></span>
      <span class="leitung__impuls leitung__impuls--zwei"></span>
      <ol class="leitung__stationen">
        @for (s of stationen(); track s.name; let i = $index) {
          <li class="leitung__station" [class.ist-mensch]="s.mensch" [style.--i]="i">
            <span class="leitung__knoten"></span>
            <span class="leitung__name">{{ s.name }}</span>
          </li>
        }
      </ol>
    </div>
  `,
  styles: [
    `
      @use 'styles/tokens' as *;
      :host { display: block; }
      /* Ein Umlauf dauert --dauer; zwei Impulse laufen um eine halbe Dauer versetzt. */
      .leitung { --dauer: 7.2s; position: relative; padding-block: 6px 0; container-type: inline-size; }
      .leitung__strang {
        position: absolute; left: 0; right: 0; top: 13px; height: $strich-regel; background: $linie;
      }
      .leitung__stationen { position: relative; display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); }
      .leitung__station { display: grid; justify-items: center; gap: 12px; }
      .leitung__knoten {
        width: 15px; height: 15px; border-radius: 50%;
        background: $papier; box-shadow: inset 0 0 0 $strich-stark $tusche-2;
      }
      .ist-mensch .leitung__knoten { border-radius: 3px; }
      .leitung__name { font-family: $mono; font-size: clamp(10.5px, 1.05vw, 13.5px); line-height: 1.3; color: $tusche-2; }
      .leitung__impuls {
        position: absolute; top: 9px; left: calc(100% / var(--n) / 2); z-index: 1;
        width: 9px; height: 9px; margin-left: -4.5px; border-radius: 50%;
        background: $petrol; opacity: 0;
        --schritt: calc(100cqi / var(--n));
      }

      @media (prefers-reduced-motion: no-preference) {
        .leitung__impuls { animation: lauf var(--dauer) linear infinite; }
        .leitung__impuls--zwei { animation-delay: calc(var(--dauer) / -2); }
        /* Jede Station leuchtet, wenn ein Impuls sie erreicht: alle halbe Dauer einmal. */
        .leitung__knoten { animation: treffer calc(var(--dauer) / 2) linear infinite; animation-delay: calc(var(--dauer) * var(--zeit, 0)); }
        .leitung__name { animation: nennen calc(var(--dauer) / 2) linear infinite; animation-delay: calc(var(--dauer) * var(--zeit, 0)); }
        .ist-mensch .leitung__knoten { animation-name: warten; }
        /* Ankunftszeit je Station als Anteil eines Umlaufs, passend zu den Marken in „lauf“ */
        .leitung__station:nth-child(2) { --zeit: 0.15; }
        .leitung__station:nth-child(3) { --zeit: 0.30; }
        .leitung__station:nth-child(4) { --zeit: 0.45; }
        .leitung__station:nth-child(5) { --zeit: 0.78; }
        .leitung__station:nth-child(6) { --zeit: 0.96; }
      }
      /* Weg in Vielfachen des Stationsabstands: 0 bis 3 zügig, Halt an der Freigabe, dann weiter bis 5 */
      @keyframes lauf {
        0%   { transform: translateX(0); opacity: 0; }
        3%   { opacity: 1; }
        45%  { transform: translateX(calc(3 * var(--schritt))); }
        60%  { transform: translateX(calc(3 * var(--schritt))); }
        96%  { transform: translateX(calc(5 * var(--schritt))); opacity: 1; }
        100% { transform: translateX(calc(5 * var(--schritt))); opacity: 0; }
      }
      @keyframes treffer {
        0%   { background: var(--petrol); box-shadow: inset 0 0 0 2px var(--petrol), 0 0 0 0 var(--petrol-schwach); }
        30%  { background: var(--papier); box-shadow: inset 0 0 0 2px var(--tusche-2), 0 0 0 9px transparent; }
        100% { background: var(--papier); box-shadow: inset 0 0 0 2px var(--tusche-2), 0 0 0 0 transparent; }
      }
      /* Die Freigabe hält das Signal sichtbar fest, solange der Impuls wartet */
      @keyframes warten {
        0%, 28% { background: var(--petrol); box-shadow: inset 0 0 0 2px var(--petrol), 0 0 0 5px var(--petrol-schwach); }
        40%  { background: var(--papier); box-shadow: inset 0 0 0 2px var(--tusche-2), 0 0 0 0 transparent; }
        100% { background: var(--papier); box-shadow: inset 0 0 0 2px var(--tusche-2), 0 0 0 0 transparent; }
      }
      @keyframes nennen {
        0%, 12% { color: var(--tusche); }
        40%, 100% { color: var(--tusche-2); }
      }
    `,
  ],
})
export class LeitungComponent {
  readonly stationen = input.required<Station[]>();
}
