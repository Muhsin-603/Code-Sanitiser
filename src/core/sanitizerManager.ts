import { Sanitizer } from '../languages/sanitizer.interface';
import { JavaScriptSanitizer } from '../languages/javascript';

export class SanitizerManager {
    private sanitizers: Map<string, Sanitizer>;

    constructor() {
        this.sanitizers = new Map();
        
        // The "Universal C-Style" Sanitizer
        // Works for any language that uses:
        // - // for line comments
        // - /* */ for block comments
        // - " or ' for strings
        const cStyleSanitizer = new JavaScriptSanitizer();

        // --- Web & Scripting ---
        this.sanitizers.set('javascript', cStyleSanitizer);
        this.sanitizers.set('typescript', cStyleSanitizer);
        this.sanitizers.set('javascriptreact', cStyleSanitizer); // JSX
        this.sanitizers.set('typescriptreact', cStyleSanitizer); // TSX
        this.sanitizers.set('dart', cStyleSanitizer); // Flutter/Dart

        // --- Backend & Enterprise ---
        this.sanitizers.set('java', cStyleSanitizer);
        this.sanitizers.set('csharp', cStyleSanitizer); // C#
        this.sanitizers.set('go', cStyleSanitizer);     // GoLang
        this.sanitizers.set('rust', cStyleSanitizer);   // Rust
        this.sanitizers.set('scala', cStyleSanitizer);  // Scala
        this.sanitizers.set('kotlin', cStyleSanitizer); // Kotlin

        // --- Systems Programming ---
        this.sanitizers.set('c', cStyleSanitizer);      // C
        this.sanitizers.set('cpp', cStyleSanitizer);    // C++
        this.sanitizers.set('objective-c', cStyleSanitizer); 
        this.sanitizers.set('swift', cStyleSanitizer);  // Swift
    }

    public getSanitizer(languageId: string): Sanitizer | undefined {
        return this.sanitizers.get(languageId);
    }
}