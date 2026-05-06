/* function getValues() {
    const n1 = Number(document.getElementById("num1").value);
    const n2 = Number(document.getElementById("num2").value);
    return { n1, n2}
}

function add() {
    const {n1,n2} = getValues();
    document.getElementById("result").textContent = "Result: " + (n1+n2);
}

function subtract() {
    const {n1,n2} =getValues();
    document.getElementById("result").textContent = "Result: " + (n1 - n2);
}

function multiply () {
    const {n1,n2} = getValues();
    document.getElementById("result").textContent = "Result: " + (n1*n2); 
}

function divide() {
    const {n1, n2} = getValues();
    document.getElementById("result").textContent = "Result: " + (n1/n2);
} */

function append(value) {
    document.getElementById("display").value += value; /* display = display + value */
}

function calculate() {
    const display = document.getElementById("display");


try {
    display.value= eval(display.value);
} catch {
    display.value = "Error";
}
}

function clearDisplay() {
    document.getElementById("display").value ="";
}
