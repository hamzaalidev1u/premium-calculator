const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let input = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        handleInput(button.textContent);
    });
});

document.addEventListener("keydown", (e) => {
    if ((e.key >= 0 && e.key <= 9) || "+-*/.".includes(e.key)) {
        handleInput(e.key);
    }
    if (e.key === "Enter") handleInput("=");
    if (e.key === "Backspace") handleInput("⌫");
});

function handleInput(value) {

    if (value === "AC") {
        input = "";
        updateDisplay("0");
        return;
    }

    if (value === "⌫") {
        input = input.slice(0, -1);
        updateDisplay(input || "0");
        return;
    }

    if (value === "=") {
        const result = safeEval(input);
        updateDisplay(result);
        input = result === "Error" ? "" : result.toString();
        return;
    }

    input += value;
    updateDisplay(input);
}

function updateDisplay(value) {
    display.textContent = value;
    display.classList.add("flash");
    setTimeout(() => {
        display.classList.remove("flash");
    }, 200);
}