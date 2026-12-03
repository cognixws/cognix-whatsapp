import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

test('extension page styles use the glass ground when painting the page background', () => {
  const ui = new URL('../ui/', import.meta.url);
  const stylesheets = readdirSync(ui, { recursive: true }).filter(path => path.endsWith('.css'));
  assert.ok(stylesheets.length > 0, 'expected at least one UI stylesheet');
  const barePageBackground = /\bbackground(?:-color)?\s*:[^;{}]*var\(\s*--pc-bg\s*(?=[,)])/;

  for (const path of stylesheets) {
    const css = readFileSync(new URL(path, ui), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const backgrounds = css.match(/\bbackground(?:-color)?\s*:[^;{}]*/g) ?? [];
    for (const background of backgrounds) {
      const withoutGlassGround = background.replace(/var\(\s*--pc-glass-ground\s*,\s*var\(\s*--pc-bg\s*\)\s*\)/g, '');
      assert.doesNotMatch(withoutGlassGround, barePageBackground, path);
    }
  }
});
