import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routen, STILLGELEGT, weiterleitungsSeite } from './routen.mjs';

test('zurückgezogene Seiten sind nicht zugleich veröffentlicht', async () => {
  const aktiv = new Set((await routen()).map((r) => r.pfad));
  for (const { pfad, nach } of STILLGELEGT) {
    assert.ok(!aktiv.has(pfad), `${pfad} ist veröffentlicht`);
    assert.ok(aktiv.has(nach), `Ziel ${nach} gibt es nicht`);
  }
});

test('Weiterleitungsseite ist nicht indexierbar und zeigt auf das Ziel', () => {
  const html = weiterleitungsSeite('/projekte');
  assert.match(html, /name="robots" content="noindex/);
  assert.match(html, /rel="canonical" href="https:\/\/ozan-orhan\.com\/projekte\/"/);
  assert.match(html, /http-equiv="refresh" content="0; url=https:\/\/ozan-orhan\.com\/projekte\/"/);
});
