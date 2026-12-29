// Player One Name

let playerOneName = document.getElementById("playerOneName");
let playerOneNameInput = document.getElementById("playerOneNameInput");
let playerOneNameBtn = document.getElementById("playerOneNameBtn");
let playerOneNameError = document.getElementById("playerOneNameError");

// Player One Number

let playerOneNumber = document.getElementById("playerOneNumber");
let playerOneNumHeading = document.getElementById("playerOneNumHeading");
let playerOneNumInput = document.getElementById("playerOneNumInput");
let playerOneNumBtn = document.getElementById("playerOneNumBtn");
let playerOneNumError = document.getElementById("playerOneNumError");

// Player Two Name

let playerTwoName = document.getElementById("playerTwoName");
let playerTwoNameInput = document.getElementById("playerTwoNameInput");
let playerTwoNameBtn = document.getElementById("playerTwoNameBtn");
let playerTwoNameError = document.getElementById("playerTwoNameError");

// Player Two Number

let playerTwoNumber = document.getElementById("playerTwoNumber");
let playerTwoNumHeading = document.getElementById("playerTwoNumHeading");
let playerTwoNumInput = document.getElementById("playerTwoNumInput");
let playerTwoNumBtn = document.getElementById("playerTwoNumBtn");
let playerTwoNumError = document.getElementById("playerTwoNumError");

// Result

let result = document.getElementById("result");
let resultHeading = document.getElementById("resultHeading");
let resultText = document.getElementById("resultText");
let playAgainBtn = document.getElementById("playAgainBtn");

// Game Info

let playerOneNameValue = "";
let playerTwoNameValue = "";
let secretNumber = 0;
let chance = 4;

// Player One Name

playerOneNameBtn.addEventListener("click", () => {
  let inputvalue = playerOneNameInput.value;

  if (inputvalue === "") {
    playerOneNameError.removeAttribute("hidden");
  } else {
    playerOneNameError.setAttribute("hidden", true);
    playerOneNameValue = inputvalue;
    playerOneName.setAttribute("hidden", true);
    playerOneNumber.removeAttribute("hidden");
    playerOneNumHeading.innerText = `Look Who's Here, ${inputvalue} !`;
  }
});

// Player One Number

playerOneNumBtn.addEventListener("click", () => {
  let inputvalue = playerOneNumInput.value;

  if (inputvalue === "") {
    playerOneNumError.removeAttribute("hidden");
  } else {
    playerOneNumError.setAttribute("hidden", true);
    secretNumber = Number(inputvalue);
    playerOneNumber.setAttribute("hidden", true);
    playerTwoName.removeAttribute("hidden");
  }
});

// Player Two Name

playerTwoNameBtn.addEventListener("click", () => {
  let inputvalue = playerTwoNameInput.value;

  if (inputvalue === "") {
    playerTwoNameError.removeAttribute("hidden");
  } else {
    playerTwoNameError.setAttribute("hidden", true);
    playerTwoNameValue = inputvalue;
    chance = 4;
    playerTwoNumInput.value = "";
    playerTwoName.setAttribute("hidden", true);
    playerTwoNumber.removeAttribute("hidden");
    playerTwoNumHeading.innerText = `Aer You ready For The Challange, ${inputvalue} ?`;
  }
});

// Player Two Number

playerTwoNumBtn.addEventListener("click", () => {
  let inputvalue = playerTwoNumInput.value;

  if (inputvalue === "") {
    playerTwoNumError.innerText = "Wher's Your number ?";
    playerTwoNumError.removeAttribute("hidden");
  } else if (Number(inputvalue) === secretNumber) {
    // Player Two wins
    playerTwoNumError.setAttribute("hidden", true);
    resultHeading.innerText = `Congratulations ${playerTwoNameValue}!`;
    resultText.innerText = `You Win! The number was ${secretNumber}`;
    playerTwoNumber.setAttribute("hidden", true);
    result.removeAttribute("hidden");

  } else {
    chance--;

    if (chance === 0) {
      // Player One wins
      playerTwoNumError.setAttribute("hidden", true);
      resultHeading.innerText = "Better luck next time!";
      resultText.innerText = `${playerOneNameValue} Wins! The number was ${secretNumber}`;
      playerTwoNumber.setAttribute("hidden", true);
      result.removeAttribute("hidden");
    } else {
      playerTwoNumError.setAttribute("hidden", true);

      if (chance === 3) {
        playerTwoNumHeading.innerText = "Not quite! Three chances left!";
      } else if (chance === 2) {
        playerTwoNumHeading.innerText = "Oops! Two chances left!";
      } else if (chance === 1) {
        playerTwoNumHeading.innerText =
          "Careful! This is your last chance!";
      }

      playerTwoNumInput.value = "";
    }
  }
});