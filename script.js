function createTable() {
    // Input fields se values uthana
    let n = document.getElementById("tableNum").value;
    let r = document.getElementById("tableRange").value;
    let resDiv = document.getElementById("result");

    // Check karna ke inputs khali to nahi
    if (n === "" || r === "") {
        alert("Meharbani karke dono dabbe bharein!");
        return;
    }

    let output = "";

    // Loop user ki di hui range tak chalega
    for (let i = 1; i <= r; i++) {
        // Example: 2 x 1 = 2
        output += n + " x " + i + " = " + (n * i) + "<br>";
    }

    // Result ko screen par dikhana
    resDiv.innerHTML = "<h3>Table of " + n + "</h3>" + output;
}
