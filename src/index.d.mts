/**
 * Verify, that passed argument is a single letter (Unicode category "L"),
 * after NFC normalization. Returns `false` for any non-string value.
 */
declare function isLetter(value: unknown): boolean;

export default isLetter;
