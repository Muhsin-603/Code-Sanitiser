// src/languages/sanitizer.interface.ts

export interface Sanitizer {
    /**
     * The unique language ID usually used by VS Code (e.g., 'javascript', 'python')
     */
    languageId: string;

    /**
     * Takes dirty code, strips comments safely, and returns clean code.
     */
    sanitize(code: string): string;
}