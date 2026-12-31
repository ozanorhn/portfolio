import { WORKS, findWork, standIso } from './works';
import { WEITERLESEN } from './weiterlesen';

describe('standIso', () => {
  it('wandelt das Datum des Messlaufs in ein ISO-Datum', () => {
    expect(standIso({ messung: { frage: '', stichprobe: '', stand: '31.12.2026', kennzahlen: [] } })).toBe(
      '2026-12-31',
    );
  });

  it('liefert ohne Messung oder bei anderem Format kein Datum', () => {
    expect(standIso({})).toBeUndefined();
    expect(standIso({ messung: { frage: '', stichprobe: '', stand: 'Dezember 2026', kennzahlen: [] } })).toBeUndefined();
  });
});

describe('WEITERLESEN', () => {
  it('verweist nur auf veröffentlichte Fallstudien', () => {
    const veroeffentlicht = new Set(WORKS.map((w) => w.slug));
    for (const [slug, w] of Object.entries(WEITERLESEN)) {
      if (!veroeffentlicht.has(slug)) continue; // Einträge unveröffentlichter Seiten werden nie gerendert
      for (const ziel of w.projekte ?? []) {
        expect(findWork(ziel)).withContext(`${slug} → ${ziel}`).toBeDefined();
        expect(ziel).withContext(`${slug} verweist auf sich selbst`).not.toBe(slug);
      }
    }
  });
});
