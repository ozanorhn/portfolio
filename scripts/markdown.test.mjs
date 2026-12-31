/**
 * Der Renderer liefert HTML, das Angular ungefiltert einsetzt. Diese Fälle müssen halten.
 * Aufruf: npm run test:skripte
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rendern } from './markdown.mjs';

const html = (md, belegt) => rendern(md, '/blog/test/', belegt).html;

test('rohes HTML wird maskiert', () => {
  const aus = html('Text <script>alert(1)</script> und <img src=x onerror=alert(1)>');
  assert.ok(!aus.includes('<script'));
  assert.ok(!/<img[^>]*onerror/.test(aus));
});

test('Links mit unsicherem Schema verlieren das href', () => {
  for (const ziel of ['javascript:alert(1)', 'data:text/html,x', '//fremd.example/pfad']) {
    const aus = html(`[klick](${ziel})`);
    assert.ok(!aus.includes('<a '), ziel);
    assert.ok(aus.includes('klick'), ziel);
  }
});

test('externe Links öffnen ohne Zugriff auf das Ursprungsfenster', () => {
  assert.match(html('[x](https://example.org/a)'), /rel="noopener" target="_blank"/);
});

test('interne Links bekommen den Schrägstrich, Anker den Seitenpfad', () => {
  assert.match(html('[x](/glossar/rag)'), /href="\/glossar\/rag\/"/);
  assert.match(html('[x](#fazit)'), /href="\/blog\/test\/#fazit"/);
});

test('Bilder nur von http(s)', () => {
  assert.ok(!html('![alt](javascript:alert(1))').includes('<img'));
  assert.match(html('![alt](https://example.org/b.png)'), /<img src="https:\/\/example.org\/b.png" alt="alt"/);
});

test('gleiche H2 bekommen verschiedene IDs, belegte IDs bleiben frei', () => {
  const aus = html('## Fazit\n\n## Fazit\n\n## Inhalt', ['inhalt']);
  assert.match(aus, /<h2 id="fazit">/);
  assert.match(aus, /<h2 id="fazit-2">/);
  assert.match(aus, /<h2 id="inhalt-2">/);
});
