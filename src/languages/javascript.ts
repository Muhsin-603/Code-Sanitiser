// src/languages/javascript.ts
import { Sanitizer } from './sanitizer.interface';


export class JavaScriptSanitizer implements Sanitizer {
    languageId = 'javascript'; 

    sanitize(code: string): string {
        // FIXED REGEX:
        // Group 1 (Full String): Wrapper for the whole string match
        // Group 2 (Quote): Captures the specific quote used (' " or `) so we can match the closing one
        // Group 3 (Block Comment): Matches /* ... */
        // Group 4 (Line Comment): Matches // until end of line
        
        const pattern = /((['"`])(?:\\.|(?!\2).)*?\2)|(\/\*[\s\S]*?\*\/)|(\/\/.*)/g;

        return code.replace(pattern, (match, fullString, quoteType, blockComment, lineComment) => {
            // Case 1: It's a string (Group 1 is defined)
            if (fullString) {
                return match; // Keep strings 100% intact
            }
            
            // Case 2: Block Comment (Group 3) -> Replace with space
            if (blockComment) {
                return ' '; 
            }
            
            // Case 3: Line Comment (Group 4) -> Remove entirely
            return ''; 
        });
    }
}