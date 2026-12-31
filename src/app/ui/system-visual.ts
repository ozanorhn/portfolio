import {
  AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, OnDestroy, PLATFORM_ID,
  inject, input, signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Motiv =
  'seo-agent' | 'aca' | 'mcp' | 'rechnung' | 'betrieb' | 'rag' | 'monitoring' | 'pocket';

/**
 * Individuelle Systemszene je Projekt: inline-SVG mit ruhiger Bewegung. Jede Szene zeigt
 * nur Bausteine, die in der Fallstudie als HTML-Text beschrieben sind; die Grafik selbst
 * ist ergänzend und trägt eine Kurzbeschreibung für Screenreader.
 * Bewegung: ein Umlauf je Szene. Ein Impuls läuft die Strecke ab, die Stationen reagieren in
 * der Reihenfolge des Ablaufs; bei reduzierter Bewegung steht das fertige Bild.
 * Der Umlauf beginnt, wenn die Szene ins Bild kommt, und ruht außerhalb davon.
 * Mit `stand` läuft nichts von selbst: der Wert stellt die Szene auf eine Stelle des Umlaufs.
 */
@Component({
  selector: 'app-system-visual',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.ruht]': 'ruht()',
    '[class.gefuehrt]': 'stand() !== null',
    '[style.--stand]': 'stand()',
  },
  templateUrl: './system-visual.html',
  styleUrl: './system-visual.scss',
})
export class SystemVisualComponent implements AfterViewInit, OnDestroy {
  readonly motiv = input.required<Motiv>();
  readonly alt = input.required<string>();
  /** Stelle im Umlauf von 0 bis 1, etwa aus dem Lesefortschritt; ohne Wert läuft die Szene selbst. */
  readonly stand = input<number | null>(null);
  /** Außerhalb des Bildes ruht die Szene; ohne IntersectionObserver läuft sie durchgehend. */
  readonly ruht = signal(false);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platform = inject(PLATFORM_ID);
  private beobachter: IntersectionObserver | undefined;

  ngAfterViewInit(): void {
    if (this.stand() !== null) return;
    if (!isPlatformBrowser(this.platform) || typeof IntersectionObserver === 'undefined') return;
    this.beobachter = new IntersectionObserver(
      ([eintrag]) => this.ruht.set(!eintrag.isIntersecting),
      { threshold: 0.25 },
    );
    this.beobachter.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.beobachter?.disconnect();
  }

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
