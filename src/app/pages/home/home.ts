import {
  AfterViewInit, Component, ChangeDetectionStrategy, ElementRef, OnDestroy, OnInit, PLATFORM_ID,
  computed, inject, signal, viewChild, viewChildren,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { KopfComponent } from '../../ui/kopf';
import { FussComponent } from '../../ui/fuss';
import { TafelComponent } from '../../ui/tafel';
import { SystemVisualComponent } from '../../ui/system-visual';
import { LeitungComponent } from '../../ui/leitung';
import { LaufbandComponent } from '../../ui/laufband';
import { LucideAngularModule, Mail, Github, Linkedin, MapPin, ArrowRight } from 'lucide-angular';
import { SeoService } from '../../core/seo.service';
import { PORTRAET_ALT, SITE, person, seiteUrl } from '../../core/site';
import { REIFE_TITEL, WORKS, type Work } from '../../data/works';
import { GRUNDSAETZE, SCHWERPUNKTE } from '../../data/schwerpunkte';
import { BlogService } from '../../data/blog';
import { STACK } from '../../data/stack';

/**
 * Vier Projekte mit dem klarsten eigenen Beitrag: Agent mit MCP, eigene MCP-Plattform,
 * RAG-Wissensbasis, Sprachagent auf eigener Hardware. Alle übrigen belegen die Schwerpunkte.
 */
const HOME_SYSTEME = [
  'seo-agent-multi-agent-system',
  'mcp-plattform-self-hosted',
  'wissensbasis-rag-mcp',
  'pocket-ai-agent',
];

/** Inhaltlicher Stand der Startseite; nur bei echten Textänderungen anpassen. */
const STAND = '2026-10-26';

/** Der Ablauf, den die Grundsätze beschreiben: vom Eingang bis zum Betrieb. */
const KETTE: { name: string; was: string; mensch?: boolean }[] = [
  { name: 'Eingang', was: 'Postfach, Board, Webhook' },
  { name: 'Modell', was: 'liest, extrahiert, formuliert' },
  { name: 'Code', was: 'prüft, rechnet, entscheidet' },
  { name: 'Freigabe', was: 'Mensch: Passkey, Status, Formular', mensch: true },
  { name: 'Aktion', was: 'schreibt, sendet, liefert aus' },
  { name: 'Betrieb', was: 'Fehlerpfad, Hänger-Wache, Protokoll' },
];
/** Welche Glieder ein Grundsatz einschaltet, in der Reihenfolge von GRUNDSAETZE. */
const GLIEDER_JE_SCHRITT = [[1, 2], [3], [5], [0, 1, 2, 3, 4, 5]];

const HOME_ARTIKEL = [
  'mcp-server-mit-n8n-erstellen',
  'agentic-rag-mcp-architektur',
  'ki-agenten-sicherheit-tuev-bsi-studie',
];

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink, KopfComponent, FussComponent, LucideAngularModule, TafelComponent, SystemVisualComponent,
    LeitungComponent, LaufbandComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly platform = inject(PLATFORM_ID);
  private readonly schrittEls = viewChildren<ElementRef<HTMLElement>>('schrittEl');
  private readonly auftakt = viewChild<ElementRef<HTMLElement>>('auftakt');
  private beobachter: IntersectionObserver | undefined;
  /** Die Schwerpunkte in Kurzform für das Laufband; ausgeschrieben stehen sie im Abschnitt darunter. */
  readonly bandworte = ['Agenten', 'MCP', 'RAG', 'Agentic Coding', 'Automatisierung', 'Self-Hosting'];
  /** Index des Grundsatzes, der gerade in der Bildmitte steht; schaltet die Glieder des stehenden Ablaufs. */
  readonly schritt = signal(0);
  readonly kette = KETTE;
  private readonly seo = inject(SeoService);
  readonly site = SITE;
  readonly IconMail = Mail;
  readonly IconGithub = Github;
  readonly IconLinkedin = Linkedin;
  readonly IconOrt = MapPin;
  readonly IconPfeil = ArrowRight;
  readonly ausgewaehlt = this.belege(HOME_SYSTEME);
  readonly anzahl = WORKS.length;
  /** Berufliche und eigene Fallstudien ohne Ausbildungsprojekte. */
  readonly anzahlKern = WORKS.filter((w) => w.reife !== 'abgeschlossen').length;
  readonly anzahlImEinsatz = WORKS.filter((w) => w.reife === 'produktiv').length;
  /** Fallstudien mit Messwerten; leer, solange keine Messung eingetragen ist. */
  readonly gemessen = WORKS.filter((w) => !!w.messung);
  readonly schwerpunkte = SCHWERPUNKTE;
  readonly grundsaetze = GRUNDSAETZE;
  readonly reifeTitel = REIFE_TITEL;
  readonly portraetAlt = PORTRAET_ALT;
  private readonly blog = toSignal(inject(BlogService).liste(), { initialValue: [] });
  /** Fachlich passende Artikel in fester Reihenfolge; fehlende Slugs fallen einfach weg. */
  readonly artikel = computed(() =>
    HOME_ARTIKEL.map((s) => this.blog().find((a) => a.slug === s)).filter((a) => !!a),
  );
  readonly stack = STACK;

  /** Slugs in Projekte auflösen; ein fehlender Slug fällt weg statt die Seite zu brechen. */
  belege(slugs: string[]): Work[] {
    return slugs.map((s) => WORKS.find((w) => w.slug === s)).filter((w): w is Work => !!w);
  }

  /** Ist das Glied des Ablaufs beim aktuellen Grundsatz eingeschaltet? */
  an(glied: number): boolean {
    return (GLIEDER_JE_SCHRITT[this.schritt()] ?? []).includes(glied);
  }

  /** Anteil der Leitung, der gefüllt ist: bis zum letzten eingeschalteten Glied. */
  readonly stand = computed(() => Math.max(...(GLIEDER_JE_SCHRITT[this.schritt()] ?? [0])) / (KETTE.length - 1));

  /** Zweistellige Ordnungszahl für Kapitel und Listen. */
  nr(i: number): string {
    return String(i + 1).padStart(2, '0');
  }

  /** Kurze Herkunft für die Karte: eigenes Projekt oder anonymisierter Unternehmenskontext. */
  herkunft(w: Work): string {
    return w.herkunft === 'eigen' ? 'Eigenes Projekt' : 'Beruflich · anonymisiert';
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platform) || typeof IntersectionObserver === 'undefined') return;
    // Aktiv ist der Grundsatz, der den mittleren Streifen des Fensters schneidet.
    this.beobachter = new IntersectionObserver(
      (eintraege) => {
        for (const e of eintraege) {
          if (e.isIntersecting) this.schritt.set(Number((e.target as HTMLElement).dataset['index']));
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );
    for (const s of this.schrittEls()) this.beobachter.observe(s.nativeElement);

    // Das Punktraster im Auftakt hellt sich unter dem Zeiger auf. Nur mit Maus und ohne reduzierte Bewegung.
    const flaeche = this.auftakt()?.nativeElement;
    if (flaeche && matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
      flaeche.addEventListener('pointermove', this.zeigerFolgen, { passive: true });
    }
  }

  private readonly zeigerFolgen = (e: PointerEvent): void => {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  ngOnDestroy(): void {
    this.beobachter?.disconnect();
    this.auftakt()?.nativeElement.removeEventListener('pointermove', this.zeigerFolgen);
  }

  ngOnInit(): void {
    this.seo.set({
      titel: `${SITE.name} – ${SITE.rolle} & ${SITE.rolleAutomation}, Hannover`,
      beschreibung:
        'Ozan Orhan, AI Automation Engineer aus Hannover: KI-Agenten mit MCP, RAG-Wissenssysteme ' +
        'und KI-Automatisierung mit Python. Fallstudien mit Architektur und Stand.',
      typ: 'profile',
      pfad: '/',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          '@id': `${SITE.origin}/#profil`,
          url: seiteUrl('/'),
          name: `${SITE.name} – ${SITE.rolle}`,
          dateModified: STAND,
          inLanguage: 'de-DE',
          primaryImageOfPage: { '@id': `${SITE.origin}/#portraet` },
          mainEntity: person(),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${SITE.origin}/#website`,
          name: SITE.name,
          url: seiteUrl('/'),
          inLanguage: 'de-DE',
          publisher: { '@id': `${SITE.origin}/#person` },
        },
      ],
    });
  }
}
