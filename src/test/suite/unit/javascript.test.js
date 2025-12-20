"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const assert = require("assert");
const javascript_1 = require("../../../../src/languages/javascript");
suite('JavaScript Sanitizer Logic', () => {
    const sanitizer = new javascript_1.JavaScriptSanitizer();
    test('Removes single line comments', () => {
        const input = 'const x = 1; // remove me';
        const expected = 'const x = 1; ';
        assert.strictEqual(sanitizer.sanitize(input), expected);
    });
    test('Removes block comments', () => {
        const input = 'const x = /* remove me */ 1;';
        const expected = 'const x =   1;';
        assert.strictEqual(sanitizer.sanitize(input), expected);
    });
    test('PROTECTS URLs in double quotes', () => {
        const input = 'const url = "http://google.com";';
        const expected = 'const url = "http://google.com";';
        assert.strictEqual(sanitizer.sanitize(input), expected);
    });
    test('PROTECTS URLs in single quotes', () => {
        const input = "const url = 'http://google.com';";
        const expected = "const url = 'http://google.com';";
        assert.strictEqual(sanitizer.sanitize(input), expected);
    });
    test('PROTECTS code in template literals', () => {
        const input = "`// Not a comment`";
        const expected = "`// Not a comment`";
        assert.strictEqual(sanitizer.sanitize(input), expected);
    });
});
//# sourceMappingURL=javascript.test.js.map