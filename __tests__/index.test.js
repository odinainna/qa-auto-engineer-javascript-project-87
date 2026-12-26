import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import { test, expect } from 'vitest';
import genDiff from '../src/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const getFixturePath = (name) => path.join(__dirname, '..', '__fixtures__', name);

test('genDiff flat json', () => {
  const expected = fs.readFileSync(getFixturePath('expected.txt'), 'utf-8').trim();
  const actual = genDiff(getFixturePath('file1.json'), getFixturePath('file2.json'));
  expect(actual).toBe(expected);
});
