// src/languages/javascript.ts
import { Sanitizer } from './sanitizer.interface';


export class JavaScriptSanitizer implements Sanitizer {
    languageId = 'javascript'; 

    sanitize(code: string): string {
        // Step 1: Strip Comments (The existing logic)
        const pattern = /((['"`])(?:\\.|(?!\2).)*?\2)|(\/\*[\s\S]*?\*\/)|(\/\/.*)/g;

        const commentFreeCode = code.replace(pattern, (match, fullString, quoteType, blockComment, lineComment) => {
            if (fullString) return match; // Keep strings
            if (blockComment) return ' '; // Block comments -> space
            return ''; // Line comments -> gone
        });

        // Step 2: Vacuum Empty Lines 🧹
        // Regex Explanation:
        // ^        -> Start of a line
        // \s* -> Any amount of whitespace (spaces/tabs)
        // [\r\n]   -> The newline character itself
        // /gm      -> Global + Multiline mode (so ^ checks every line, not just start of string)
        return commentFreeCode.replace(/^\s*[\r\n]/gm, '');
    }
    
}