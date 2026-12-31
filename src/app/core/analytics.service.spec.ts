import { ergebnisHost, istEigenesGithub } from './analytics.service';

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

describe('istEigenesGithub', () => {
  it('erkennt Profil und eigene Repositories', () => {
    expect(istEigenesGithub('https://github.com/ozanorhn')).toBeTrue();
    expect(istEigenesGithub('https://github.com/ozanorhn/')).toBeTrue();
    expect(istEigenesGithub('https://github.com/ozanorhn/portfolio#readme')).toBeTrue();
  });

  it('zählt fremde Konten nicht, auch nicht mit gleichem Namensanfang', () => {
    expect(istEigenesGithub('https://github.com/ozanorhn-anders/repo')).toBeFalse();
    expect(istEigenesGithub('https://github.com/angular/angular')).toBeFalse();
    expect(istEigenesGithub('/projekte')).toBeFalse();
  });
});
