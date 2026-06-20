const quotes = [
    "Believe in yourself.",
    "Never give up.",
    "Success comes from hard work.",
    "Practice makes perfect.",
    "Dream big and dare to fail.",
    "Stay positive and keep learning.",
    "Every day is a new opportunity."
];

const quoteText = document.getElementById("quote");
const btn = document.getElementById("btn");

function generateQuote() {

    let randomIndex = Math.floor(Math.random() * quotes.length);

    quoteText.innerText = quotes[randomIndex];
}

btn.addEventListener("click", generateQuote);