import * as path from 'path';
import { runTests } from '@vscode/test-electron';

async function main() {
    try {
        console.log("🔵 [Launcher] Starting test runner...");
        const extensionDevelopmentPath = path.resolve(__dirname, '../../');
        const extensionTestsPath = path.resolve(__dirname, './suite/index');
        
        console.log("🔵 [Launcher] Launching VS Code...");
        await runTests({ extensionDevelopmentPath, extensionTestsPath });
        console.log("🟢 [Launcher] Tests finished successfully!");
    } catch (err) {
        console.error('🔴 [Launcher] Failed to run tests');
        console.error(err);
        process.exit(1);
    }
}

main();