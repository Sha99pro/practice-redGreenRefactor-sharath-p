const countVowels = require("../countVowels");

describe("countVowels", () => {
    test("count vowels in the string", () => {
        expect(countVowels("Watermelon")).toBe(4);
    });
    test("count vowels in the string", () => {
        expect(countVowels("hello")).toBe(2);
    });
    test("count vowels in the string", () => {
        expect(countVowels("world")).toBe(1);
    });
    test("count vowels in the string", () => {
        expect(countVowels("Cantaloupe")).toBe(5);
    });
    test("count vowels in the string", () => {
        expect(countVowels("aeiou")).toBe(5);
    });
    test("count vowels in the string", () => {
        expect(countVowels("")).toBe(0);
    });
})