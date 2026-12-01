"use strict";

var isLetter = require("./index");

describe("error handling", function () {
    it("should return false when passed non-string value", function () {
        expect(isLetter(null)).toEqual(false);
        expect(isLetter(undefined)).toEqual(false);
        expect(isLetter(NaN)).toEqual(false);
        expect(isLetter(123)).toEqual(false);
        expect(isLetter(5)).toEqual(false);
    });

    it("should return false for objects, arrays and String wrappers", function () {
        expect(isLetter({})).toEqual(false);
        expect(isLetter(["a"])).toEqual(false);
        expect(isLetter(new String("a"))).toEqual(false);
        expect(isLetter(true)).toEqual(false);
        expect(isLetter(Symbol("a"))).toEqual(false);
    });

    it("should return false when passed non-letter unicode value", function () {
        expect(isLetter("💩")).toEqual(false);
    });

    it("should return false for an empty string", function () {
        expect(isLetter("")).toEqual(false);
    });

    it("should return false for digits", function () {
        expect(isLetter("0")).toEqual(false);
        expect(isLetter("1")).toEqual(false);
        expect(isLetter("9")).toEqual(false);
        expect(isLetter("\u0663")).toEqual(false); // ARABIC-INDIC DIGIT THREE
        expect(isLetter("\u{1D7D8}")).toEqual(false); // MATHEMATICAL DOUBLE-STRUCK DIGIT ZERO
    });

    it("should return false for whitespace", function () {
        expect(isLetter(" ")).toEqual(false);
        expect(isLetter("\t")).toEqual(false);
        expect(isLetter("\n")).toEqual(false);
        expect(isLetter("\u00A0")).toEqual(false);
        expect(isLetter("a\n")).toEqual(false);
        expect(isLetter(" a")).toEqual(false);
    });

    it("should return false for punctuation and symbols", function () {
        expect(isLetter(".")).toEqual(false);
        expect(isLetter(",")).toEqual(false);
        expect(isLetter("!")).toEqual(false);
        expect(isLetter("-")).toEqual(false);
        expect(isLetter("@")).toEqual(false);
        expect(isLetter("\u00BF")).toEqual(false); // INVERTED QUESTION MARK
        expect(isLetter("\u20AC")).toEqual(false); // EURO SIGN
    });

    it("should return false for emoji", function () {
        expect(isLetter("\u{1F600}")).toEqual(false);
        expect(isLetter("\u{1F44D}\u{1F3FD}")).toEqual(false);
        expect(isLetter("\u{1F1F5}\u{1F1F1}")).toEqual(false); // flag PL
    });

    it("should return false for a lone combining mark", function () {
        expect(isLetter("\u0328")).toEqual(false);
    });

    it("should return false for a lone surrogate", function () {
        expect(isLetter("\uD840")).toEqual(false);
    });
});

describe("happy path", function () {
    it("should return true on single strings", function () {
        expect(isLetter("a")).toEqual(true);
        expect(isLetter("Z")).toEqual(true);
        expect(isLetter("h")).toEqual(true);
        expect(isLetter("ź")).toEqual(true);
        expect(isLetter("ü")).toEqual(true);
        expect(isLetter("ß")).toEqual(true);
        expect(isLetter("ą")).toEqual(true);
    });

    it("should return true for every Polish letter", function () {
        "aąbcćdeęfghijklłmnńoóprsśtuwyzźżAĄBCĆDEĘFGHIJKLŁMNŃOÓPRSŚTUWYZŹŻ"
            .split("")
            .forEach(function (letter) {
                expect(isLetter(letter)).withContext(letter).toEqual(true);
            });
    });

    it("should return true for letters from other scripts", function () {
        expect(isLetter("\u03B1")).toEqual(true); // GREEK SMALL LETTER ALPHA
        expect(isLetter("\u03A9")).toEqual(true); // GREEK CAPITAL LETTER OMEGA
        expect(isLetter("\u0416")).toEqual(true); // CYRILLIC CAPITAL LETTER ZHE
        expect(isLetter("\u0436")).toEqual(true); // CYRILLIC SMALL LETTER ZHE
        expect(isLetter("\u05D0")).toEqual(true); // HEBREW LETTER ALEF
        expect(isLetter("\u0628")).toEqual(true); // ARABIC LETTER BEH
        expect(isLetter("\u0915")).toEqual(true); // DEVANAGARI LETTER KA
        expect(isLetter("\u3042")).toEqual(true); // HIRAGANA LETTER A
        expect(isLetter("\u4E2D")).toEqual(true); // CJK UNIFIED IDEOGRAPH-4E2D
        expect(isLetter("\uAC00")).toEqual(true); // HANGUL SYLLABLE GA
    });

    it("should return true for letters outside the BMP", function () {
        expect(isLetter("\u{20000}")).toEqual(true); // CJK Extension B
        expect(isLetter("\u{1D49C}")).toEqual(true); // MATHEMATICAL SCRIPT CAPITAL A
        expect(isLetter("\u{10330}")).toEqual(true); // GOTHIC LETTER AHSA
    });

    it("should return true for letters added after Unicode 8", function () {
        expect(isLetter("\uA7CA")).toEqual(true); // LATIN SMALL LETTER S WITH SHORT STROKE OVERLAY
    });

    it("should return true for a letter written in NFD form", function () {
        expect(isLetter("a\u0328")).toEqual(true); // a + COMBINING OGONEK
        expect(isLetter("z\u0301")).toEqual(true); // z + COMBINING ACUTE ACCENT
        expect(isLetter("\u0415\u0308")).toEqual(true); // CYRILLIC E + COMBINING DIAERESIS
    });
});

describe("multiple characters", function () {
    it("should return false on words", function () {
        expect(isLetter("dog")).toEqual(false);
        expect(isLetter("small")).toEqual(false);
        expect(isLetter("kitten")).toEqual(false);
    });

    it("should return false on two letters", function () {
        expect(isLetter("ab")).toEqual(false);
        expect(isLetter("\u0436\u0436")).toEqual(false);
        expect(isLetter("\u{20000}\u{20000}")).toEqual(false);
        expect(isLetter("a1")).toEqual(false);
    });

    it("should return false for a letter with marks that do not compose", function () {
        expect(isLetter("q\u0301")).toEqual(false);
    });
});

describe("ES module entry", function () {
    it("should export the same function as default", async function () {
        var mod = await import("./index.mjs");
        expect(mod.default).toBe(isLetter);
    });
});
