import {
  Component, ChangeDetectionStrategy, ElementRef, HostListener,
  computed, inject, signal, viewChild,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule, Menu, X, Sun, Moon } from 'lucide-angular';
import { SITE } from '../core/site';
import { ThemeService } from '../core/theme.service';

interface MenuPunkt {
  label: string;
  pfad: string;
  fragment?: string;
}

@Component({
  selector: 'app-kopf',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip" href="#inhalt">Zum Inhalt springen</a>

    <header class="kopf">
      <div class="wrap kopf__zeile">
        <!-- Marke -->
        <a routerLink="/" class="kopf__marke" [attr.aria-label]="site.name + ', Startseite'">
          <!-- Bildmarke: hell im hellen Modus, Negativ im dunklen; der Name steht daneben -->
          <img class="kopf__zeichen kopf__zeichen--hell" src="assets/img/logo-hell.webp"
               width="50" height="28" alt="" aria-hidden="true" decoding="async" />
          <img class="kopf__zeichen kopf__zeichen--negativ" src="assets/img/logo-negativ.webp"
               width="49" height="28" alt="" aria-hidden="true" decoding="async" />
          <span class="kopf__wort">{{ site.name }}</span>
        </a>

        <!-- Navigation ab mittleren Breiten -->
        <nav class="kopf__nav" aria-label="Hauptnavigation">
          @for (p of punkte; track p.label) {
            @if (p.fragment) {
              <a [routerLink]="p.pfad" [fragment]="p.fragment">{{ p.label }}</a>
            } @else {
              <a [routerLink]="p.pfad" routerLinkActive="ist-aktiv">{{ p.label }}</a>
            }
          }
        </nav>

        <div class="kopf__rechts">
          <button
            type="button"
            class="kopf__knopf"
            (click)="theme.wechseln()"
            [attr.aria-label]="dunkel() ? 'Zu hellem Erscheinungsbild wechseln' : 'Zu dunklem Erscheinungsbild wechseln'"
            [attr.aria-pressed]="dunkel()"
          >
            <lucide-icon [img]="dunkel() ? IconSun : IconMoon" [size]="19" [strokeWidth]="1.75" />
          </button>

          <a class="kopf__cta" routerLink="/" fragment="kontakt">Kontakt</a>

          <!-- Menü nur auf schmalen Geräten -->
          <div class="kopf__menue">
            <button
              #knopf
              type="button"
              class="kopf__knopf"
              [attr.aria-expanded]="offen()"
              aria-controls="hauptmenue"
              [attr.aria-label]="offen() ? 'Menü schließen' : 'Menü öffnen'"
              (click)="umschalten()"
            >
              <lucide-icon [img]="offen() ? IconX : IconMenu" [size]="22" [strokeWidth]="1.75" />
            </button>

            @if (offen()) {
              <nav #panel id="hauptmenue" class="kopf__panel" aria-label="Navigation">
                <ul>
                  @for (p of alleP; track p.label) {
                    <li>
                      @if (p.fragment) {
                        <a [routerLink]="p.pfad" [fragment]="p.fragment" (click)="schliessen()">
                          {{ p.label }}
                        </a>
                      } @else {
                        <a
                          [routerLink]="p.pfad"
                          routerLinkActive="ist-aktiv"
                          [routerLinkActiveOptions]="{ exact: p.pfad === '/' }"
                          (click)="schliessen()"
                        >{{ p.label }}</a>
                      }
                    </li>
                  }
                </ul>
                <hr class="regel-haar" />
                <ul class="kopf__panel-klein">
                  @for (p of rechtliches; track p.label) {
                    <li><a [routerLink]="p.pfad" (click)="schliessen()">{{ p.label }}</a></li>
                  }
                </ul>
              </nav>
            }
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [
    `
      @use 'styles/tokens' as *;

      .kopf { border-bottom: $strich-regel solid $linie; }
      .kopf__zeile {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: $s6;
        padding-block: 14px;
      }

      /* ─── Marke ─────────────────────────────────────────────────── */
      .kopf__marke { display: inline-flex; align-items: center; gap: 10px; flex: none; min-height: 44px; }
      .kopf__zeichen { height: 24px; width: auto; flex: none; display: block; }
      .kopf__zeichen--negativ { display: none; }
      :host-context([data-theme='dunkel']) .kopf__zeichen--hell { display: none; }
      :host-context([data-theme='dunkel']) .kopf__zeichen--negativ { display: block; }
      .kopf__wort {
        font-family: $display;
        font-size: 19px;
        font-weight: 650;
        letter-spacing: -0.015em;
        white-space: nowrap;
      }

      /* ─── Inline-Navigation ─────────────────────────────────────── */
      .kopf__nav {
        display: flex;
        gap: clamp(4px, 1vw, 12px);
        margin-left: auto;
        font-family: $sans;
        font-size: 15.5px;
        font-weight: 500;
        color: $tusche-2;
      }
      .kopf__nav a {
        display: inline-flex; align-items: center; min-height: 44px; padding-inline: 10px;
        text-decoration: underline; text-decoration-color: transparent;
        text-decoration-thickness: 2px; text-underline-offset: 0.5em;
        transition: color 140ms linear, text-decoration-color 140ms linear;
      }
      .kopf__nav a:hover { color: $tusche; }
      .kopf__nav a.ist-aktiv { color: $tusche; text-decoration-color: $petrol; }

      .kopf__rechts { display: flex; align-items: center; gap: $s2; flex: none; }

      .kopf__knopf {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        color: $tusche-2;
        transition: color 140ms linear;
      }
      .kopf__knopf:hover { color: $petrol; }

      .kopf__cta {
        display: inline-flex;
        align-items: center;
        height: 44px;
        padding-inline: 18px;
        background: $tusche;
        color: $papier;
        border-radius: 3px;
        font-family: $sans;
        font-size: 15px;
        font-weight: 600;
        transition: background-color 140ms linear;
      }
      .kopf__cta:hover { background: $petrol; }

      /* ─── Menü nur schmal ───────────────────────────────────────── */
      .kopf__menue { position: relative; display: none; }

      .kopf__panel {
        position: absolute;
        top: calc(100% + #{$s3});
        right: 0;
        z-index: 60;
        min-width: 15rem;
        padding: $s3 0;
        background: $papier;
        border: $strich-regel solid $tusche;
        border-radius: 3px;
        box-shadow: 0 12px 32px -12px rgb(15 20 24 / 0.28);
      }
      .kopf__panel a {
        display: block;
        padding: $s3 $s5;
        font-family: $display;
        font-weight: 600;
        font-size: 21px;
        line-height: 1.2;
        letter-spacing: -0.015em;
        transition: color 120ms linear, background-color 120ms linear;
      }
      .kopf__panel a:hover { color: $petrol; background: $papier-tief; }
      .kopf__panel a.ist-aktiv { color: $petrol; }
      .kopf__panel .regel-haar { margin: $s3 $s5; }
      .kopf__panel-klein a {
        font-family: $sans;
        font-size: 14.5px;
        color: $tusche-2;
        padding-block: 10px;
      }

      @media (max-width: 860px) {
        .kopf__nav { display: none; }
        .kopf__menue { display: block; }
      }
      /* Logo, Name, Theme und Menü brauchen den Platz; Kontakt steht im Menü */
      @media (max-width: 480px) { .kopf__cta { display: none; } }
    `,
  ],
})
export class KopfComponent {
  readonly site = SITE;
  readonly theme = inject(ThemeService);
  readonly dunkel = computed(() => this.theme.theme() === 'dunkel');

  readonly IconMenu = Menu;
  readonly IconX = X;
  readonly IconSun = Sun;
  readonly IconMoon = Moon;

  readonly offen = signal(false);
  private readonly knopf = viewChild<ElementRef<HTMLButtonElement>>('knopf');
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');

  /** Inline sichtbar */
  readonly punkte: MenuPunkt[] = [
    { label: 'Projekte', pfad: '/projekte' },
    { label: 'Schwerpunkte', pfad: '/', fragment: 'schwerpunkte' },
    { label: 'Über mich', pfad: '/', fragment: 'profil' },
    { label: 'Blog', pfad: '/blog' },
    { label: 'Glossar', pfad: '/glossar' },
  ];
  /** Im Menü auf schmalen Geräten, inklusive Kontakt */
  readonly alleP: MenuPunkt[] = [
    { label: 'Start', pfad: '/' },
    { label: 'Projekte', pfad: '/projekte' },
    { label: 'Schwerpunkte', pfad: '/', fragment: 'schwerpunkte' },
    { label: 'Über mich', pfad: '/', fragment: 'profil' },
    { label: 'Blog', pfad: '/blog' },
    { label: 'Glossar', pfad: '/glossar' },
    { label: 'Kontakt', pfad: '/', fragment: 'kontakt' },
  ];
  readonly rechtliches: MenuPunkt[] = [
    { label: 'Faktenseite', pfad: '/facts' },
    { label: 'Impressum', pfad: '/impressum' },
    { label: 'Datenschutz', pfad: '/datenschutz' },
  ];

  umschalten(): void { this.offen.update((o) => !o); }

  schliessen(): void {
    this.offen.set(false);
    this.knopf()?.nativeElement.focus();
  }

  @HostListener('document:keydown.escape')
  beiEscape(): void { if (this.offen()) this.schliessen(); }

  @HostListener('document:pointerdown', ['$event'])
  beiKlickAussen(ev: PointerEvent): void {
    if (!this.offen()) return;
    const ziel = ev.target as Node;
    if (this.panel()?.nativeElement.contains(ziel)) return;
    if (this.knopf()?.nativeElement.contains(ziel)) return;
    this.offen.set(false);
  }
}
