import * as vscode from 'vscode';
import { postQuestion } from '../usecase/postQuestion';

export function registerAskQuestionCommand() {
    return vscode.commands.registerCommand('code-coach.askQuestion', async () => {
        try {
            const resultText = await postQuestion();
            // showInformationMessage is single-line-ish; keep it short.
            const short = resultText.length > 500 ? `${resultText.slice(0, 500)}...` : resultText;
            vscode.window.showInformationMessage(short);
        } catch (e) {
            const message = e instanceof Error ? e.message : String(e);
            vscode.window.showErrorMessage(`Backend request failed: ${message}`);
        }
    });
}
