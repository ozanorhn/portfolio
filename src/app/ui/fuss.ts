import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowUpRight } from 'lucide-angular';
import { SITE } from '../core/site';
import { ConsentService } from '../core/consent.service';
import { inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { GlossarService } from '../data/glossar';

@Component({
  selector: 'app-fuss',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="fuss" [class.fuss--abstand]="abstand()">
      <div class="wrap">
        <div class="fuss__band">
          <div>
            <p class="fuss__name">{{ site.name }}</p>
            <p class="fuss__rolle">{{ site.rolle }} · {{ site.rolleAutomation }}</p>
          </div>
          <nav class="fuss__nav" aria-label="Weitere Seiten">
            <a routerLink="/" fragment="kontakt">Kontakt</a>
            <a [href]="site.github" target="_blank" rel="noopener noreferrer">
              GitHub<lucide-icon [img]="IconExtern" [size]="12" [strokeWidth]="2" />
            </a>
            <a [href]="site.linkedin" target="_blank" rel="noopener noreferrer">
              LinkedIn<lucide-icon [img]="IconExtern" [size]="12" [strokeWidth]="2" />
            </a>
            <a routerLink="/projekte">Projekte</a>
            @if (glossar()?.length) {
              <a href="/glossar/">Glossar</a>
            }
            <a routerLink="/impressum">Impressum</a>
            <a routerLink="/datenschutz">Datenschutz</a>
            <button type="button" class="cookie-btn" (click)="consent.oeffnen()">Cookie-Einstellungen</button>
            <a routerLink="/facts">Faktenseite</a>
          </nav>
        </div>
      </div>
    </footer>
  `,
  styles: [
    `
      @use 'styles/tokens' as *;
      .fuss { padding-block: $s6 $s7; }
      .fuss--abstand { margin-top: $band; border-top: $strich-regel solid $linie; }
      .fuss__band {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: $s5 $s6;
      }
      .fuss__name { font-family: $display; font-weight: 650; font-size: 19px; letter-spacing: -0.015em; }
      .fuss__rolle { margin-top: 2px; font-size: 15.5px; color: $tusche-2; }
      .fuss__nav {
        display: flex;
        flex-wrap: wrap;
        gap: 0 $s5;
        align-content: flex-start;
        font-family: $sans;
        font-size: 15px;
        color: $tusche-2;
        max-width: 34rem;
      }
      /* 44 px hohe Ziele */
      .fuss__nav a, .cookie-btn {
        display: inline-flex; align-items: center; gap: 3px; min-height: 44px;
        text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 0.3em;
        transition: color 140ms linear, text-decoration-color 140ms linear;
      }
      .fuss__nav a:hover, .cookie-btn:hover { color: $tusche; text-decoration-color: $linie; }
      .cookie-btn { padding: 0; border: 0; background: none; color: inherit; cursor: pointer; font: inherit; }
    `,
  ],
})
export class FussComponent {
  /** Abstand und Linie nach oben; entfällt, wenn die Seite mit einem farbigen Band endet. */
  readonly abstand = input(true);
  /** Link nur, wenn es veröffentlichte Begriffe gibt */
  readonly glossar = toSignal(inject(GlossarService).liste());
  readonly consent = inject(ConsentService);
  readonly site = SITE;
  readonly IconExtern = ArrowUpRight;
}
