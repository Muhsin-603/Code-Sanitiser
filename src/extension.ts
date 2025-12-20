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
            let formatEdits: vscode.TextEdit[] | undefined;
            if (hasActiveSelection) {
                formatEdits = await vscode.commands.executeCommand<vscode.TextEdit[]>(
                    'vscode.executeFormatRangeProvider',
                    document.uri,
                    editor.selection,
                    { tabSize: editor.options.tabSize, insertSpaces: editor.options.insertSpaces }
                );
            } else {
                formatEdits = await vscode.commands.executeCommand<vscode.TextEdit[]>(
                    'vscode.executeFormatDocumentProvider',
                    document.uri,
                    { tabSize: editor.options.tabSize, insertSpaces: editor.options.insertSpaces }
                );
            }
            if (formatEdits && formatEdits.length > 0) {
                await editor.edit(editBuilder => {
                    formatEdits!.forEach(edit => {
                        editBuilder.replace(edit.range, edit.newText);
                    });
                }, { undoStopBefore: false, undoStopAfter: false });
            }
        } catch (error) {
            console.log('Formatter not available or failed:', error);
        }
        const message = hasActiveSelection ? 'Sanitized & Formatted Selection ✨' : 'Sanitized & Formatted File ✨';
        vscode.window.setStatusBarMessage(message, 2000);
    });
    context.subscriptions.push(disposable);
}
export function deactivate() { }