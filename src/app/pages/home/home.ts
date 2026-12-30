import {
  AfterViewInit, Component, ChangeDetectionStrategy, ElementRef, OnDestroy, OnInit, PLATFORM_ID,
  computed, inject, signal, viewChildren,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { KopfComponent } from '../../ui/kopf';
import { FussComponent } from '../../ui/fuss';
import { TafelComponent } from '../../ui/tafel';
import { SystemVisualComponent } from '../../ui/system-visual';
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
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly platform = inject(PLATFORM_ID);
  private readonly stuecke = viewChildren<ElementRef<HTMLElement>>('stueck');
  private beobachter: IntersectionObserver | undefined;
  /** Index des Projekts, das gerade in der Bildmitte steht; steuert die stehende Systemszene. */
  readonly aktiv = signal(0);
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

  /** Kurze Herkunft für die Karte: eigenes Projekt oder anonymisierter Unternehmenskontext. */
  herkunft(w: Work): string {
    return w.herkunft === 'eigen' ? 'Eigenes Projekt' : 'Beruflich · anonymisiert';
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platform) || typeof IntersectionObserver === 'undefined') return;
    // Aktiv ist das Projekt, das den mittleren Streifen des Fensters schneidet.
    this.beobachter = new IntersectionObserver(
      (eintraege) => {
        for (const e of eintraege) {
          if (e.isIntersecting) this.aktiv.set(Number((e.target as HTMLElement).dataset['index']));
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );
    for (const s of this.stuecke()) this.beobachter.observe(s.nativeElement);
  }

  ngOnDestroy(): void { this.beobachter?.disconnect(); }

  ngOnInit(): void {
    this.seo.set({
      titel: `${SITE.name} – ${SITE.rolle} · KI-Automatisierung, n8n, Hannover`,
      beschreibung:
        'Ozan Orhan, AI Engineer aus Hannover: KI-Agenten mit MCP, RAG-Wissenssysteme und ' +
        'KI-Automatisierung mit n8n und Python. Fallstudien mit Architektur.',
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
