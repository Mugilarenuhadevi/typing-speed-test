const quotes = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing fast requires practice and focus.",
  "JavaScript makes web pages interactive.",
  "Stay curious and keep learning every day."
];

let startTime, endTime;
const quoteEl = document.getElementById("quote");
const inputEl = document.getElementById("input");
const resultEl = document.getElementById("result");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
    alert("Button Clicked");
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteEl.textContent = randomQuote;
  inputEl.value = "";
  inputEl.disabled = false;
  inputEl.focus();
  resultEl.textContent = "";
  startTime = new Date().getTime();
});

inputEl.addEventListener("input", () => {
  if (inputEl.value === quoteEl.textContent) {
    endTime = new Date().getTime();
    const timeTaken = (endTime - startTime) / 1000; // in seconds
    const wordCount = quoteEl.textContent.split(" ").length;
    const speed = Math.round((wordCount / timeTaken) * 60); // WPM
    resultEl.textContent = `🎯 You typed at ${speed} words per minute!`;
    inputEl.disabled = true;
  }
});