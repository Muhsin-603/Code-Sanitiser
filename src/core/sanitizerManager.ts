import * as vscode from 'vscode';
import { Sanitizer } from '../languages/sanitizer.interface';
import { JavaScriptSanitizer } from '../languages/javascript';
export class SanitizerManager {
    private sanitizers: Map<string, Sanitizer> = new Map();
    constructor() {
        this.register(new JavaScriptSanitizer());
    }
    private register(sanitizer: Sanitizer) {
        this.sanitizers.set(sanitizer.languageId, sanitizer);
        if (sanitizer.languageId === 'javascript') {
            this.sanitizers.set('typescript', sanitizer);
            this.sanitizers.set('javascriptreact', sanitizer);
            this.sanitizers.set('typescriptreact', sanitizer);
        }
    }
    public getSanitizer(languageId: string): Sanitizer | undefined {
        return this.sanitizers.get(languageId);
    }
    public getSanitizedText(document: vscode.TextDocument): string | null {
        const languageId = document.languageId;
        const sanitizer = this.sanitizers.get(languageId);
        if (!sanitizer) {
            vscode.window.showErrorMessage(`Sanitizer not supported for language: ${languageId}`);
            return null;
        }
        const text = document.getText();
        return sanitizer.sanitize(text);
    }
}