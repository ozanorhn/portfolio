import {
  Bot, Library, Plug, Workflow, LayoutTemplate, ShieldCheck, type LucideIconData,
} from 'lucide-angular';

/**
 * Tech-Stack in sechs Gruppen, zweispaltig auf breiten Flächen. Bewusst klein:
 * Es steht nur, was in den dokumentierten Projekten tatsächlich vorkommt.
 */
export interface StackGruppe {
  titel: string;
  icon: LucideIconData;
  eintraege: string[];
}

export const STACK: StackGruppe[] = [
  {
    titel: 'AI-Systeme & Agenten',
    icon: Bot,
    eintraege: [
      'Tool Calling', 'Structured Outputs', 'Multi-Agent-Orchestrierung',
      'Human-in-the-loop', 'Agent Skills',
    ],
  },
  {
    titel: 'RAG & Retrieval',
    icon: Library,
    eintraege: ['RAG', 'Embeddings', 'Vector Search', 'Chunking', 'pgvector'],
  },
  {
    titel: 'LLM & Integration',
    icon: Plug,
    eintraege: ['OpenAI', 'Claude', 'Claude Code', 'Codex', 'OpenRouter', 'MCP', 'REST APIs', 'Webhooks'],
  },
  {
    titel: 'Automation & Backend',
    icon: Workflow,
    eintraege: ['Python', 'n8n', 'FastAPI', 'PostgreSQL', 'Supabase', 'Docker', 'Traefik'],
  },
  {
    titel: 'Frontend',
    icon: LayoutTemplate,
    eintraege: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'SCSS'],
  },
  {
    titel: 'Betrieb',
    icon: ShieldCheck,
    eintraege: ['Docker Compose', 'Caddy', 'Cloudflare', 'Backups', 'Credential Store'],
  },
];
