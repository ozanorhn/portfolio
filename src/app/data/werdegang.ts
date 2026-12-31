export interface Station {
  von: string;
  bis: string;
  rolle: string;
  ort: string;
  text: string;
}

/** Neueste Station zuerst. Betriebe stehen als Art des Betriebs, nicht mit Namen. */
export const WERDEGANG: Station[] = [
  {
    von: '08/2025',
    bis: 'heute',
    rolle: 'Junior Analytics & AI Specialist',
    ort: 'Agentur für Online-Marketing, Hannover',
    text: 'KI-Agenten mit Tool-Anbindung, eine RAG-Wissensbasis mit MCP-Server und Automatisierungen für interne Abläufe. Dazu Backend-Logik mit Python und Django und KPI-Dashboards mit Angular.',
  },
  {
    von: '03/2025',
    bis: 'heute',
    rolle: 'Weiterbildung Backend-Entwicklung',
    ort: 'Developer Akademie, remote',
    text: 'Laufend. Python, Django, REST-APIs, PostgreSQL, Redis, Docker und Linux.',
  },
  {
    von: '01/2024',
    bis: '03/2025',
    rolle: 'Weiterbildung Softwareentwicklung, Schwerpunkt Frontend',
    ort: 'Developer Akademie, remote',
    text: 'Abschlusszertifikat im März 2025. 18 Module und über 12 Projekte, einzeln und im Team, mit TypeScript und Angular.',
  },
  {
    von: '01/2022',
    bis: '06/2024',
    rolle: 'Anlagenmechaniker',
    ort: 'Zwei Fachbetriebe, Hannover',
    text: 'Wärmepumpen und Solaranlagen installiert und gewartet, Fehler an technischen Anlagen gesucht und behoben. Sechs Auszubildende angeleitet.',
  },
  {
    von: '08/2017',
    bis: '01/2022',
    rolle: 'Ausbildung zum Anlagenmechaniker',
    ort: 'Fachbetrieb, Hannover',
    text: 'Heizungs-, Sanitär- und Lüftungstechnik: Wartung, Reparatur und Störungsanalyse.',
  },
];
