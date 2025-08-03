let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

function append(char) {
  display.value += char;
}

function clearDisplay() {
  display.value = "";
}

function delChar() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    const input = display.value;
    const output = eval(input);
    display.value = output;

    // Add input = output to history
    const historyItem = document.createElement("li");
    historyItem.textContent = `${input} = ${output}`;
    historyList.prepend(historyItem); // latest on top
  } catch {
    display.value = "Error";
  }
}
function clearHistory() {
  document.getElementById("historyList").innerHTML = "";
}


