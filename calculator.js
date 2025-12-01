const displayScreen = document.getElementById("display");
let defaultValue = displayScreen.textContent = '0';
const calculateHistory = [];

function insertNumber(number) {
    const displayScreen = document.getElementById("display");
    if (displayScreen.textContent === defaultValue) {
        displayScreen.textContent = number;
    } else {
        displayScreen.textContent += number;
    }
}
function eraseNumber() {
    const displayScreen = document.getElementById("display");
    displayScreen.textContent = displayScreen.textContent.substring(0, displayScreen.textContent.length - 1);
    if (displayScreen.textContent === '0') {
        displayScreen.textContent = defaultValue;
    }
}
function clearInput() {
    const displayScreen = document.getElementById("display");
    displayScreen.textContent = defaultValue;
}
function equalTo() {
    const displayScreen = document.getElementById("display");
    if (displayScreen.textContent) {
        const expression = displayScreen.textContent;
        displayScreen.textContent = eval(displayScreen.textContent);
        const result = displayScreen.textContent;
        calculateHistory.push({
            expression: expression,
            result: result
        });

    } else {
        return false;
    }
}
function getHistory() {
    if (calculateHistory.length === 0) {
        return "No history recorded yet."
    }
    const historyStrings = calculateHistory.map((item, index) => {
        return `(${index + 1}) ${item.expression} = ${item.result}`;
    });
     return historyStrings.join('\n');
}
