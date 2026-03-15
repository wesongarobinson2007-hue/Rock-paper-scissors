let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const resultText = document.getElementById("resultText");

const userScoreDisplay = document.getElementById("userScore");
const computerScoreDisplay = document.getElementById("computerScore");

const userMove = document.getElementById("userMove");
const computerMove = document.getElementById("computerMove");

const resetBtn = document.getElementById("resetBtn");

const options = ["rock","paper","scissors"];


choices.forEach(choice => {

choice.addEventListener("click", () => {

let userChoice = choice.dataset.choice;

let computerChoice = options[Math.floor(Math.random()*3)];

userMove.textContent = userChoice;
computerMove.textContent = computerChoice;

determineWinner(userChoice,computerChoice);

});

});


function determineWinner(user,computer){

if(user === computer){
resultText.textContent = "It's a Draw!";
return;
}

if(
(user === "rock" && computer === "scissors") ||
(user === "paper" && computer === "rock") ||
(user === "scissors" && computer === "paper")
){
userScore++;
userScoreDisplay.textContent = userScore;
resultText.textContent = "You Win!";
}
else{
computerScore++;
computerScoreDisplay.textContent = computerScore;
resultText.textContent = "Computer Wins!";
}

}


resetBtn.addEventListener("click", () => {

userScore = 0;
computerScore = 0;

userScoreDisplay.textContent = 0;
computerScoreDisplay.textContent = 0;

userMove.textContent = "-";
computerMove.textContent = "-";

resultText.textContent = "Make your move!";

});