import * as vscode from 'vscode';
import { SanitizerManager } from './core/sanitizerManager';
export function activate(context: vscode.ExtensionContext) {
    const manager = new SanitizerManager();
    let disposable = vscode.commands.registerCommand('code-sanitiser.sanitize', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }
        const document = editor.document;
        const selections = editor.selections;
        const hasActiveSelection = selections.some(s => !s.isEmpty);
        await editor.edit(editBuilder => {
            if (hasActiveSelection) {
                for (const selection of selections) {
                    if (!selection.isEmpty) {
                        const originalText = document.getText(selection);
                        const sanitizer = manager.getSanitizer(document.languageId);
                        if (sanitizer) {
                            const cleanText = sanitizer.sanitize(originalText);
                            editBuilder.replace(selection, cleanText);
                        }
                    }
                }
            } else {
                const fullText = document.getText();
                const sanitizer = manager.getSanitizer(document.languageId);
                if (sanitizer) {
                    const cleanText = sanitizer.sanitize(fullText);
                    const fullRange = new vscode.Range(
                        document.positionAt(0),
                        document.positionAt(fullText.length)
                    );
                    editBuilder.replace(fullRange, cleanText);
                }
            }
        });
        try {
            if (hasActiveSelection) {
                await vscode.commands.executeCommand('editor.action.formatSelection');
            } else {
                await vscode.commands.executeCommand('editor.action.formatDocument');
            }
        } catch (error) {
            console.warn('Formatting failed (possibly no formatter installed):', error);
        }
        const message = hasActiveSelection ? 'Sanitized & Formatted Selection ✨' : 'Sanitized & Formatted File ✨';
        vscode.window.setStatusBarMessage(message, 2000);
    });
    context.subscriptions.push(disposable);
}
export function deactivate() { }