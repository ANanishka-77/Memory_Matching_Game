let emojis = [
  "🍎",
  "🍎",
  "🍌",
  "🍌",
  "🍇",
  "🍇",
  "🍊",
  "🍊",
  "🍿",
  "🍿",
  "🍬",
  "🍬",
];

// Selecting HTML elements
let movesCount = document.getElementById("moves");
let matchesCount = document.getElementById("matches");
let totalCount = document.getElementById("total");
let cardsContainer = document.querySelector(".cardsContainer");
let button = document.getElementById("restartBtn");
let timerElement = document.getElementById("timer");
let notmatches = document.getElementById("nomatch");

// Game variables
let firstcard = null;
let secondcard = null;
let lockBoard = false;
let moves = 0;
let matches = 0;
let notmatch = 0;

let seconds = 0;
let timerInterval = null;
let timerStarted = false;

// Creating cards
function createCards() {
  emojis.sort(() => Math.random() - 0.5);

  emojis.forEach(function (emoji) {
    let card = document.createElement("div");

    card.classList.add("card");
    card.textContent = "*";
    card.style.backgroundColor = "pink";

    card.isFlipped = false;
    card.isMatched = false;

    card.addEventListener("click", function () {
      // Prevent clicking an open or matched card
      if (card.isFlipped || card.isMatched || lockBoard) {
        return;
      }

      startTimer();

      // Flip the card
      card.textContent = emoji;
      card.isFlipped = true;

      // First card selection
      if (firstcard === null) {
        firstcard = card;
      }

      // Second card selection
      else {
        secondcard = card;
        lockBoard = true;

        // Increase moves
        moves++;
        movesCount.textContent = moves;

        // Check matching
        if (firstcard.textContent === secondcard.textContent) {
          // Cards matched
          matches++;

          matchesCount.textContent = matches;

          firstcard.isMatched = true;
          secondcard.isMatched = true;

          firstcard = null;
          secondcard = null;
          lockBoard = false;

          // Winning condition
          if (matches === emojis.length / 2) {
            setTimeout(function () {
              clearInterval(timerInterval);
              alert("Congratulations! You Won! 🎉");
            }, 300);
          }
        } else {
          // Cards did not match

          notmatch++;
          notmatches.textContent = notmatch;

          setTimeout(function () {
            firstcard.textContent = "*";
            secondcard.textContent = "*";

            firstcard.isFlipped = false;
            secondcard.isFlipped = false;

            firstcard = null;
            secondcard = null;
            lockBoard = false;
          }, 1000);
        }
      }
    });

    cardsContainer.appendChild(card);
  });
}

createCards();

button.addEventListener("click", function () {
  moves = 0;
  matches = 0;
  notmatch = 0;

  movesCount.textContent = moves;
  matchesCount.textContent = matches;
  notmatches.textContent = notmatch;

  firstcard = null;
  secondcard = null;
  lockBoard = false;

  cardsContainer.innerHTML = "";

  clearInterval(timerInterval);

  seconds = 0;
  timerStarted = false;
  timerInterval = null;
  timerElement.textContent = "Time: 00:00";

  createCards();
});

function startTimer() {
  if (!timerStarted) {
    timerStarted = true;

    timerInterval = setInterval(function () {
      seconds++;

      let minutes = Math.floor(seconds / 60);
      let remainingSeconds = seconds % 60;

      timerElement.textContent =
        "Time: " +
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0");
    }, 1000);
  }
}
