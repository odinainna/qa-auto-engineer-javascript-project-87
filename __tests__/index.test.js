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
test('genDiff throws on unsupported extension', () => {
  expect(() => genDiff(getFixturePath('file.txt'), getFixturePath('file1.json'))).toThrow(
    'Unsupported file format: .txt',
  );
});

test('genDiff throws on file without extension', () => {
  expect(() => genDiff(getFixturePath('noext'), getFixturePath('file1.json'))).toThrow(
    'Unsupported file format',
  );
});

test('genDiff flat yaml', () => {
  const expected = fs.readFileSync(getFixturePath('expected.txt'), 'utf-8').trim()
  const actual = genDiff(getFixturePath('file1.yml'), getFixturePath('file2.yml'))
  expect(actual).toBe(expected)
})

test('genDiff json and yaml together', () => {
  const expected = fs.readFileSync(getFixturePath('expected.txt'), 'utf-8').trim()
  const actual = genDiff(getFixturePath('file1.json'), getFixturePath('file2.yml'))
  expect(actual).toBe(expected)
})

test('genDiff with explicit stylish format', () => {
  const expected = fs.readFileSync(getFixturePath('expected.txt'), 'utf-8').trim()
  const actual = genDiff(getFixturePath('file1.json'), getFixturePath('file2.json'), 'stylish')
  expect(actual).toBe(expected)
})

test('genDiff throws on unknown output format', () => {
  expect(() => genDiff(getFixturePath('file1.json'), getFixturePath('file2.json'), 'unknown')).toThrow(
    'Unknown format',
  )
})
