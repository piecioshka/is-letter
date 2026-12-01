# is-letter

[![node version](https://img.shields.io/node/v/is-letter.svg)](https://www.npmjs.com/package/is-letter)
[![npm version](https://badge.fury.io/js/is-letter.svg)](https://badge.fury.io/js/is-letter)
[![downloads count](https://img.shields.io/npm/dt/is-letter.svg)](https://www.npmjs.com/package/is-letter)
[![size](https://packagephobia.com/badge?p=is-letter)](https://packagephobia.com/result?p=is-letter)
[![license](https://img.shields.io/npm/l/is-letter.svg)](https://piecioshka.mit-license.org)
[![github-ci](https://github.com/piecioshka/is-letter/actions/workflows/ci.yml/badge.svg)](https://github.com/piecioshka/is-letter/actions/workflows/ci.yml)

🔨 Is it a letter?

## Usage

Installation:

```bash
npm install is-letter
```

```javascript
const isLetter = require('is-letter');
// or: import isLetter from 'is-letter';

isLetter('a'); // => true
isLetter('ą'); // => true
isLetter('𝒜'); // => true (letters outside the BMP)
isLetter('a\u0328'); // => true (input is normalized to NFC)
isLetter('abba'); // => false
isLetter('1'); // => false
isLetter(null); // => false
```

A letter is a single code point from the Unicode category `L` (`/^\p{L}$/u`), checked after `value.normalize('NFC')`. Requires Node.js 12 or newer.

## License

[The MIT License](https://piecioshka.mit-license.org) @ 2026
