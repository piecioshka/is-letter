/**
 * @author Piotr Kowalski <piecioshka@gmail.com> (https://piecioshka.pl/)
 * @example
 * var isLetter = require('is-letter');
 * isLetter('a'); // => true
 * isLetter('abba'); // => false
 */

'use strict';

var SINGLE_LETTER = /^\p{L}$/u;

/**
 * Verify, that passed argument is a string.
 *
 * @param {unknown} value
 * @returns {boolean}
 */
function isString(value) {
    return (typeof value === 'string');
}

/**
 * Verify, that passed argument is a single letter (Unicode category "L").
 * The value is normalized to NFC first, so a letter written as a base
 * character plus combining marks (e.g. "ą") is accepted as well.
 *
 * @param {unknown} value
 * @returns {boolean}
 */
function isLetter(value) {
    return isString(value) && SINGLE_LETTER.test(value.normalize('NFC'));
}

module.exports = isLetter;
