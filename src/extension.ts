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
        
        // Check if the user has actually selected text (vs just a blinking cursor)
        // We filter out empty selections to be sure
        const hasActiveSelection = selections.some(s => !s.isEmpty);

        await editor.edit(editBuilder => {
            if (hasActiveSelection) {
                // Strategy A: Sanitize ONLY the selected blocks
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
                // Strategy B: Sanitize the WHOLE file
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

        // --- THE FORMATTING LOGIC ---
        try {
            if (hasActiveSelection) {
                // If we only touched a specific part, only format that part.
                // This respects the user's context and doesn't mess up the rest of the file.
                await vscode.commands.executeCommand('editor.action.formatSelection');
            } else {
                // If we touched the whole file, format the whole document.
                await vscode.commands.executeCommand('editor.action.formatDocument');
            }
        } catch (error) {
            // Failsafe: If they don't have a formatter installed, don't crash the extension.
            // Just warn them silently in the console.
            console.warn('Formatting failed (possibly no formatter installed):', error);
        }
        
        const message = hasActiveSelection ? 'Sanitized & Formatted Selection ✨' : 'Sanitized & Formatted File ✨';
        vscode.window.setStatusBarMessage(message, 2000);
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}