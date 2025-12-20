"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/test/suite/unit/javascript.test.ts
const assert = require("assert");
const javascript_1 = require("../../../../src/languages/javascript");
suite('JavaScript Sanitizer Logic', () => {
    const sanitizer = new javascript_1.JavaScriptSanitizer();
    test('Removes single line comments', () => {
        const input = 'const x = 1; // This is a comment';
        const expected = 'const x = 1; ';
        assert.strictEqual(sanitizer.sanitize(input), expected);
    });
    test('Removes block comments', () => {
        const input = 'const x = /* comment */ 1;';
        // Note: Our logic replaces block comments with a space to be safe
        const expected = 'const x =   1;';
        assert.strictEqual(sanitizer.sanitize(input), expected);
    });
    test('DOES NOT remove URLs in strings', () => {
        // The ultimate trap
        const input = 'const url = "http://google.com";';
        const expected = 'const url = "http://google.com";';
        assert.strictEqual(sanitizer.sanitize(input), expected);
    });
    test('Handles mixed nested quotes', () => {
        const input = "const str = 'Do not remove // this comment'; // But remove this one";
        const expected = "const str = 'Do not remove // this comment'; ";
        assert.strictEqual(sanitizer.sanitize(input), expected);
    });
    test('Handles template literals with newlines', () => {
        const input = `const s = \`
           // this is text inside backticks
        \`; // real comment`;
        // The comment inside backticks must stay. The one outside must go.
        const expected = `const s = \`
           // this is text inside backticks
        \`; `;
        assert.strictEqual(sanitizer.sanitize(input), expected);
    });
});
//# sourceMappingURL=javascript.test.js.map