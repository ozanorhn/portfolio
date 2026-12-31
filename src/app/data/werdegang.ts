export interface Station {
  von: string;
  bis: string;
  rolle: string;
  ort: string;
}

/** Neueste Station zuerst. Betriebe stehen als Art des Betriebs, nicht mit Namen. */
export const WERDEGANG: Station[] = [
  {
    von: '08/2025',
    bis: 'heute',
    rolle: 'Junior Analytics & AI Specialist',
    ort: 'Agentur für Online-Marketing, Hannover',
  },
  {
    von: '01/2024',
    bis: 'heute',
    rolle: 'Weiterbildung Softwareentwicklung',
    ort: 'Developer Akademie: Frontend mit Abschluss 03/2025, Backend laufend',
  },
];
