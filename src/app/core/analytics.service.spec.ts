import { ergebnisHost } from './analytics.service';

describe('ergebnisHost', () => {
  it('erkennt eine Ergebnisseite auf einer eigenen Subdomain', () => {
    expect(ergebnisHost('https://belegprobe.ozan-orhan.com')).toBe('belegprobe.ozan-orhan.com');
    expect(ergebnisHost('https://auftragsagent.ozan-orhan.com/#m12')).toBe('auftragsagent.ozan-orhan.com');
  });

  it('zählt die Hauptseite, fremde Seiten und interne Pfade nicht', () => {
    expect(ergebnisHost('https://ozan-orhan.com/projekte')).toBeNull();
    expect(ergebnisHost('https://www.ozan-orhan.com/')).toBeNull();
    expect(ergebnisHost('https://example.com/?x=belegprobe.ozan-orhan.com')).toBeNull();
    expect(ergebnisHost('https://ozan-orhan.com.example.org')).toBeNull();
    expect(ergebnisHost('/projekte')).toBeNull();
  });
});
