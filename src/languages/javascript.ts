import { Sanitizer } from './sanitizer.interface';
export class JavaScriptSanitizer implements Sanitizer {
    languageId = 'javascript';
    sanitize(code: string): string {
        const pattern = /((['"`])(?:\\.|(?!\2).)*?\2)|(\/\*[\s\S]*?\*\/)|(\/\/.*)/g;
        const commentFreeCode = code.replace(pattern, (match, fullString, quoteType, blockComment, lineComment) => {
            if (fullString) return match;
            if (blockComment) return ' ';
            return '';
        });
        return commentFreeCode.replace(/^\s*[\r\n]/gm, '');
    }
}