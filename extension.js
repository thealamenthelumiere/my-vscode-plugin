// Этот код запускается когда плагин активируется
const vscode = require('vscode');

/**
 * Функция активации плагина
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
    console.log('🎉 Плагин "Мой первый плагин" запущен!');

    // Создаем команду для показа приветствия
    let helloCommand = vscode.commands.registerCommand('myplugin.hello', function () {
        // Показываем информационное сообщение
        vscode.window.showInformationMessage('Привет от моего первого плагина! 🚀');
    });

    // Добавляем команду в контекст
    context.subscriptions.push(helloCommand);

    // Также покажем сообщение при запуске
    vscode.window.showInformationMessage('Мой плагин успешно загружен! Нажми Ctrl+Shift+P и напиши "Показать приветствие"');
}

/**
 * Функция деактивации плагина
 */
function deactivate() {}

// Экспортируем функции для VS Code
module.exports = {
    activate,
    deactivate
};