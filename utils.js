function safeEval(expression) {
    try {
        return Function('"use strict";return (' + expression + ')')();
    } catch {
        return "Error";
    }
}