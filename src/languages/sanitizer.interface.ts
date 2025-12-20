export interface Sanitizer {
    languageId: string;
    sanitize(code: string): string;
}