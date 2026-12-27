function checkLetter() {
    let letter = document.getElementById("letter")
        .value.trim().toUpperCase();

    if (!/^[A-Z]$/.test(letter)) {
        document.getElementById("result").innerHTML =
            "Please enter one letter from A to Z";
        return;
    }

    let number = letter.charCodeAt(0) - 64;

    let prime = number > 1;

    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            prime = false;
            break;
        }
    }

    document.getElementById("result").innerHTML =
        "Letter: " + letter + "<br>" +
        "Number: " + number + "<br>" +
        "Prime: " + (prime ? "Yes" : "No") + "<br>" +
        "Type: " + (number % 2 === 0 ? "Even" : "Odd");
}
