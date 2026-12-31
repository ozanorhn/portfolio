import {
  ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, input, signal, viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { KopfComponent } from '../../ui/kopf';
import { FussComponent } from '../../ui/fuss';
import { TafelComponent } from '../../ui/tafel';
import { SystemFlowComponent } from '../../ui/system-flow';
import { AgentStateFlowComponent } from '../../ui/agent-state-flow';
import { ToolInvocationComponent, type ToolAufruf } from '../../ui/tool-invocation';
import { ApprovalExampleComponent } from '../../ui/approval-example';
import { CaseStudyNavComponent } from '../../ui/case-study-nav';
import { SystemVisualComponent } from '../../ui/system-visual';
import { AblaufAusklappenComponent } from '../../ui/ablauf-ausklappen';
import { LucideAngularModule, ArrowRight, ArrowUpRight } from 'lucide-angular';
import { MesswerteComponent } from '../../ui/messwerte';
import { SeoService } from '../../core/seo.service';
import { AnalyticsService } from '../../core/analytics.service';
import { SITE, seiteUrl } from '../../core/site';
import { REIFE_TITEL, abschnitte, findWork, nachbar, standIso, type FlussStation } from '../../data/works';
import { BlogService } from '../../data/blog';
import { GlossarService } from '../../data/glossar';
import { WEITERLESEN } from '../../data/weiterlesen';

/** Google kürzt ab etwa 60 Zeichen; der Name kommt nur dazu, wenn er noch passt. */
const TITEL_MAX = 60;

function projektTitel(titel: string): string {
  const mitName = `${titel} — ${SITE.name}`;
  return mitName.length <= TITEL_MAX ? mitName : titel;
}

@Component({
  selector: 'app-projekt',
  standalone: true,
  imports: [
    RouterLink, KopfComponent, FussComponent, TafelComponent, SystemFlowComponent,
    AgentStateFlowComponent, ToolInvocationComponent, ApprovalExampleComponent,
    CaseStudyNavComponent, LucideAngularModule, SystemVisualComponent, AblaufAusklappenComponent, MesswerteComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:scroll)': 'lesen()' },
  templateUrl: './projekt.html',
  styleUrl: './projekt.scss',
})
export class ProjektComponent {
  private readonly seo = inject(SeoService);
  private readonly analytics = inject(AnalyticsService);
  /** Zuletzt gemeldete Fallstudie: ein Event pro Aufruf, auch wenn der effect erneut läuft. */
  private gemeldet: string | null = null;
  readonly IconExtern = ArrowUpRight;
  readonly IconPfeil = ArrowRight;
  readonly reifeTitel = REIFE_TITEL;
  readonly site = SITE;
  readonly slug = input<string>('');
  private readonly korpus = viewChild<ElementRef<HTMLElement>>('korpus');
  /** Wie weit der Text gelesen ist, von 0 bis 1; stellt die kleine Systemszene neben dem Text. */
  readonly lesestand = signal(0);

  lesen(): void {
    const el = this.korpus()?.nativeElement;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const anteil = (window.innerHeight / 2 - r.top) / r.height;
    // In Hundertsteln, damit nicht jedes Scroll-Ereignis die Szene neu stellt
    this.lesestand.set(Math.round(Math.min(Math.max(anteil, 0), 0.96) * 100) / 100);
  }

  /** Abstrahiertes Beispiel eines Toolaufrufs über MCP. */
  readonly beispielAufruf: ToolAufruf = {
    name: 'todoist.create_task',
    eingabe: [
      { feld: 'title', wert: 'VPS konfigurieren' },
      { feld: 'due_string', wert: 'morgen' },
    ],
    status: 'completed',
    ergebnis: 'Aufgabe erstellt',
  };
  /** Abstrahiertes Freigabe-Gate der Leistungsnachweis Automation. */
  readonly freigabeFluss: FlussStation[] = [
    { label: 'Monatliche Freigabe', note: 'Anfrage' },
    { label: 'Slack-Nachricht', note: 'Human-in-the-loop' },
    { label: 'Reaction Trigger', note: 'Emoji' },
    { label: 'Switch', note: 'Reaktion → Pfad' },
    { label: 'Zeitraum', note: 'Monat' },
    { label: 'Workflow-Ausführung', note: 'Toggl → Dokumente' },
  ];
  readonly work = computed(() => findWork(this.slug()));
  readonly naechste = computed(() => nachbar(this.slug()));
  /** Veröffentlichte Artikel, die in Strapi dieser Fallstudie zugeordnet sind */
  private readonly blogListe = toSignal(inject(BlogService).liste(), { initialValue: [] });
  private readonly glossar = toSignal(inject(GlossarService).liste(), { initialValue: [] });
  private readonly weiter = computed(() => WEITERLESEN[this.slug()] ?? {});
  /** Strapi-Zuordnung (projektSlugs) plus lokal gepflegte Querverweise aus weiterlesen.ts */
  readonly fachartikel = computed(() => {
    const lokal = this.weiter().artikel ?? [];
    return this.blogListe().filter(
      (a) => a.projektSlugs?.includes(this.slug()) || lokal.includes(a.slug),
    );
  });
  readonly verwandteProjekte = computed(() =>
    (this.weiter().projekte ?? []).map((s) => findWork(s)).filter((w) => !!w),
  );
  readonly begriffe = computed(() =>
    (this.weiter().begriffe ?? [])
      .map((s) => this.glossar().find((b) => b.slug === s))
      .filter((b) => !!b),
  );
  readonly nav = computed(() => {
    const w = this.work();
    return w ? abschnitte(w) : [];
  });

  constructor() {
    effect(() => {
      const w = this.work();
      if (!w) {
        this.seo.set({
          titel: `Projekt nicht gefunden — ${SITE.name}`,
          beschreibung: 'Dieser Eintrag existiert nicht.',
          pfad: `/projekte/${this.slug()}`,
          noindex: true,
        });
        return;
      }
      const bild = w.plate?.kind === 'bild' ? w.plate.ref : undefined;
      const schema: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': w.repo ? 'SoftwareSourceCode' : 'CreativeWork',
        '@id': `${seiteUrl(`/projekte/${w.slug}`)}#projekt`,
        name: w.titel,
        headline: w.titel,
        description: w.lede,
        abstract: w.lede,
        url: seiteUrl(`/projekte/${w.slug}`),
        inLanguage: 'de-DE',
        keywords: w.stack.join(', '),
        creativeWorkStatus: REIFE_TITEL[w.reife],
        creator: { '@type': 'Person', '@id': `${SITE.origin}/#person`, name: SITE.name, url: seiteUrl('/') },
        isPartOf: { '@id': `${seiteUrl('/projekte')}#sammlung` },
      };
      const stand = standIso(w);
      if (stand) schema['dateModified'] = stand;
      if (bild) schema['image'] = /^https?:/.test(bild) ? bild : `${SITE.origin}/${bild.replace(/^\//, '')}`;
      // Die Fallstudie fasst die öffentliche Ergebnisseite der Messung zusammen
      const ergebnisseiten = (w.messung?.links ?? []).map((l) => l.href);
      if (ergebnisseiten.length) schema['isBasedOn'] = ergebnisseiten;
      if (w.repo) schema['codeRepository'] = w.repo;
      // programmingLanguage gibt es nur an SoftwareSourceCode
      if (w.repo && w.sprachen?.length) schema['programmingLanguage'] = w.sprachen;

      this.seo.set({
        titel: projektTitel(w.seoTitel ?? w.titel),
        beschreibung: w.seoBeschreibung ?? w.lede,
        pfad: `/projekte/${w.slug}`,
        bild,
        typ: 'article',
        breadcrumb: [
          { name: 'Start', pfad: '/' },
          { name: 'Projekte', pfad: '/projekte' },
          { name: w.titel, pfad: `/projekte/${w.slug}` },
        ],
        jsonLd: schema,
      });

      if (this.gemeldet !== w.slug) {
        this.gemeldet = w.slug;
        this.analytics.senden('portfolio_project_view', {
          project_slug: w.slug,
          project_name: w.titel,
          project_category: w.gruppe,
        });
      }
    });
  }
}
