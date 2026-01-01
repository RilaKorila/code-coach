import * as vscode from 'vscode';

export function registerHelloWorldCommand() {
    return vscode.commands.registerCommand('code-coach.helloWorld', () => {
        vscode.window.showInformationMessage('Hello World from code-coach!');
    });
}
