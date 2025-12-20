// src/extension.ts
import * as vscode from 'vscode';
import { SanitizerManager } from './core/sanitizerManager';

export function activate(context: vscode.ExtensionContext) {
    const manager = new SanitizerManager();

    let disposable = vscode.commands.registerCommand('code-sanitiser.sanitize', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return; // No active editor, nothing to do
        }

        const document = editor.document;
        const cleanText = manager.getSanitizedText(document);

        if (cleanText !== null) {
            // 1. Replace the text in the editor
            const fullRange = new vscode.Range(
                document.positionAt(0),
                document.positionAt(document.getText().length)
            );

            await editor.edit(editBuilder => {
                editBuilder.replace(fullRange, cleanText);
            });

            // 2. Trigger VS Code's native format command
            await vscode.commands.executeCommand('editor.action.formatDocument');
            
            // Subtle success message
            vscode.window.setStatusBarMessage('Code sanitized ✨', 2000);
        }
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}