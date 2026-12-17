// Sanitize a log: keys, then e-mails, then card numbers, in that order.
// latin1 keeps one char per byte, so untouched bytes round-trip exactly.
const { readFileSync, writeFileSync, readdirSync, mkdirSync } = require('node:fs');
const { join } = require('node:path');

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];

const KEY = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARD = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

let text = readFileSync(join(inDir, name)).toString('latin1');
text = text.replace(KEY, '[KEY]');
text = text.replace(EMAIL, '[EMAIL]');
text = text.replace(CARD, '[CARD]');

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, name.replace(/\.in$/, '') + '.out'), Buffer.from(text, 'latin1'));
