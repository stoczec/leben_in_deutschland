import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

// Correct answers of the official BAMF test, https://oet.bamf.de/ords/oetut/f?p=514:1, read on 2026-12-30.
const GENERAL = [
  '42133412341342214114134312232223132142421222111322',
  '31441242424224414434441314434344333121313442241211',
  '21244422234212343433113321313132214233211212142432',
  '23423311121433144431443223242323211244342131211323',
  '22221233422331214244143242234143143422232311422222',
  '41143422242111441433244244413322224132321331234121',
].join('');
const LANDS = {
  BW: '1232232244',
  BY: '2433224442',
  BE: '4332241443',
  BB: '1132231442',
  HB: '3222221131',
  HH: '2132241322',
  HE: '1433214342',
  MV: '3232212342',
  NI: '3132211142',
  NW: '2232243342',
  RP: '1133241142',
  SL: '4333223242',
  SN: '4133212442',
  ST: '4432223342',
  SH: '3332234142',
  TH: '4432232242',
};
let vite;
let questions;

before(async () => {
  vite = await createServer({ appType: 'custom', logLevel: 'silent', server: { middlewareMode: true, hmr: false } });
  questions = (await vite.ssrLoadModule('/src/data/dataNew.js')).default;
});

after(() => vite.close());

const wrongKeys = (list, official) =>
  list.filter((q, i) => q.answers.ansKey !== Number(official[i])).map((q) => q.id);

test('general questions have the official answer keys', () => {
  const general = questions.filter((q) => !q.land);
  assert.equal(general.length, GENERAL.length);
  assert.deepEqual(wrongKeys(general, GENERAL), []);
});

test('state questions have the official answer keys', () => {
  const wrong = Object.entries(LANDS).flatMap(([land, official]) => {
    const own = questions.filter((q) => q.land === land);
    assert.equal(own.length, official.length, land);
    return wrongKeys(own, official);
  });
  assert.deepEqual(wrong, []);
});
