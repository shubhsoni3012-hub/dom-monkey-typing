// Array of small paragraphs
const paragraphs = [
  "Coding is fun when you practice every day. Start with simple projects like this typing test to build your skills step by step.",
  "JavaScript makes web pages interactive. Once you understand loops, arrays, and functions, you can build almost anything in the browser.",
  "Consistency is more important than speed when learning to type. Focus on accuracy first and your words per minute will naturally increase."
];

// Select HTML elements
const textDisplay = document.querySelector("#text-display");
const inputBox = document.querySelector("#input-box");
const timeDisplay = document.querySelector("#time");
const wpmDisplay = document.querySelector("#wpm");
const accuracyDisplay = document.querySelector("#accuracy");
const mistakesDisplay = document.querySelector("#mistakes");
const restartBtn = document.querySelector("#restart-btn");

let currentParagraph = "";
let time = 0;
let timerStarted = false;
let timerId = null;

// Pick a random paragraph and render each character as a <span>
const loadParagraph = () => {
  const randomIndex = Math.floor(Math.random() * paragraphs.length);
  currentParagraph = paragraphs[randomIndex];

  textDisplay.innerHTML = "";

  // Split string into an array of characters and loop with forEach
  currentParagraph.split("").forEach((char, index) => {
    const span = document.createElement("span");
    span.innerText = char;

    // Highlight the very first letter
    if (index === 0) {
      span.classList.add("active");
    }

    textDisplay.appendChild(span);
  });
};

// Check typing on every input event
const checkTyping = () => {
  // Start timer on first keystroke
  if (!timerStarted) {
    timerStarted = true;
    timerId = setInterval(() => {
      time++;
      timeDisplay.innerText = time;
    }, 1000);
  }

  const typedChars = inputBox.value.split("");
  const allSpans = textDisplay.querySelectorAll("span");

  let mistakes = 0;
  let correctChars = 0;

  // Loop through every span using forEach
  allSpans.forEach((span, index) => {
    const typedChar = typedChars[index];

    // Reset previous classes
    span.classList.remove("correct", "incorrect", "active");

    if (typedChar == null) {
      // Character hasn't been typed yet
      if (index === typedChars.length) {
        span.classList.add("active"); // Move cursor to current letter
      }
    } else if (typedChar === span.innerText) {
      span.classList.add("correct");
      correctChars++;
    } else {
      span.classList.add("incorrect");
      mistakes++;
    }
  });

  // Update stats
  mistakesDisplay.innerText = mistakes;

  // Calculate Accuracy
  const accuracy = typedChars.length > 0
    ? Math.round((correctChars / typedChars.length) * 100)
    : 100;
  accuracyDisplay.innerText = accuracy;

  // Calculate WPM (5 characters = 1 word)
  if (time > 0) {
    const wpm = Math.round((correctChars / 5) / (time / 60));
    wpmDisplay.innerText = wpm;
  }

  // Stop test when finished
  if (typedChars.length >= currentParagraph.length) {
    clearInterval(timerId);
    inputBox.disabled = true;
  }
};

// Reset the test
const restartTest = () => {
  clearInterval(timerId);
  time = 0;
  timerStarted = false;

  inputBox.value = "";
  inputBox.disabled = false;
  inputBox.focus();

  timeDisplay.innerText = 0;
  wpmDisplay.innerText = 0;
  accuracyDisplay.innerText = 100;
  mistakesDisplay.innerText = 0;

  loadParagraph();
};

// Event listeners
inputBox.addEventListener("input", checkTyping);
restartBtn.addEventListener("click", restartTest);

// Initialize on page load
loadParagraph();