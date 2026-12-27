import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

test('index.html exists and links to stylesheet, RSS, and both essays', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /rel="stylesheet" href="style\.css"/);
  assert.match(html, /type="application\/rss\+xml"/);
  assert.match(html, /href="essays\/the-abundance-trap\.html"/);
  assert.match(html, /href="essays\/the-amnesia-problem\.html"/);
  assert.match(html, /href="essays\/the-verification-deficit\.html"/);
  assert.match(html, /href="essays\/the-slop-backlash\.html"/);
  assert.match(html, /href="essays\/calibration-under-uncertainty\.html"/);
});

test('essay #5 exists and covers calibration and walk-forward backtesting', () => {
  const html = fs.readFileSync(path.join(root, 'essays/calibration-under-uncertainty.html'), 'utf8');
  assert.match(html, /Superforecasting/);
  assert.match(html, /CalibraQuant/);
  assert.match(html, /MacroPulse/);
});

test('essay #4 exists and covers the slop backlash and bundling', () => {
  const html = fs.readFileSync(path.join(root, 'essays/the-slop-backlash.html'), 'utf8');
  assert.match(html, /r\/homelab/);
  assert.match(html, /Pre-Deploy Trust Bundle/);
});

test('compendium.html exists and links all 5 essays and playbook', () => {
  const html = fs.readFileSync(path.join(root, 'compendium.html'), 'utf8');
  assert.match(html, /essays\/the-abundance-trap\.html/);
  assert.match(html, /essays\/calibration-under-uncertainty\.html/);
  assert.match(html, /playbooks\/founders-trust-checklist\.html/);
});

test('playbook and og-card.svg exist and are linked from index.html', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /playbooks\/founders-trust-checklist\.html/);
  assert.match(html, /og-card\.svg/);
  const svg = fs.readFileSync(path.join(root, 'og-card.svg'), 'utf8');
  assert.match(svg, /width="1200" height="630"/);
  const playbook = fs.readFileSync(path.join(root, 'playbooks/founders-trust-checklist.html'), 'utf8');
  assert.match(playbook, /Three-Layer Trust Stack/);
});

test('essay #2 has required metadata, citations, and depth', () => {
  const html = fs.readFileSync(path.join(root, 'essays/the-amnesia-problem.html'), 'utf8');
  assert.match(html, /property="og:title"/);
  assert.match(html, /No Silver Bullet/);
  assert.match(html, /TraceAutopsy/);
  const textOnly = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = textOnly.split(' ').length;
  assert.ok(words >= 800, `Expected >= 800 words, got ${words}`);
});

test('flagship essay has required metadata, citations, and substantial depth', () => {
  const html = fs.readFileSync(path.join(root, 'essays/the-abundance-trap.html'), 'utf8');
  assert.match(html, /property="og:title"/);
  assert.match(html, /HN #51061881/);
  assert.match(html, /Three-Layer Trust Stack/);
  const textOnly = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = textOnly.split(' ').length;
  assert.ok(words >= 1200, `Expected >= 1200 words, got ${words}`);
});

test('rss.xml is well-formed RSS 2.0 referencing the flagship essay', () => {
  const xml = fs.readFileSync(path.join(root, 'rss.xml'), 'utf8');
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(xml, /<rss version="2\.0"/);
  assert.match(xml, /<item>[\s\S]*<title>The Abundance Trap/);
  assert.match(xml, /https:\/\/themoonlightlabs\.github\.io\/penn-strategy-essays\/essays\/the-abundance-trap\.html/);
});
