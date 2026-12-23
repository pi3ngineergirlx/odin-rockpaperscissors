// check if console works
console.log("Hello World")

// get rock, paper, scissors at random from computer
function getComputerChoice() {
  const rand = Math.random();
  if (rand <= 0.33) {
    console.log("computer selects: rock");
    return "rock";
  } 
  else if (rand <= 0.67) {
    console.log("computer selects: paper");
    return "paper";
  } 
  else {
    console.log("computer selects: scissors");
    return "scissors";
  }
}

getComputerChoice();

// get human choice
function getHumanChoice() {
    let humanChoice = prompt('enter r(rock), p(paper), or s(scissors)')
    if (humanChoice === 'r') {
        console.log("you select: rock");
        return "rock"
    }
    else if (humanChoice === 'p') {
        console.log("you select: paper");
        return "paper";
    }
    else if (humanChoice === 's') {
        console.log("you select: scissors");
        return "scissors";
    }
    else {
        console.log("invalid input: please enter r, p, or s");
        return "invalid input";
    }
}

getHumanChoice();

// declare score variables
let computerScore = 0;
let humanScore = 0;

// define winning rules
const winningRules = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper"
};

// play a game with 5 rounds
function playGame() {
    // play a single round
    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();
        if (humanChoice === computerChoice) {
            console.log('tie')
            return `tie! both selected ${humanChoice}.`;
        }
        // check if human's choice beats computer's choice
        if (winningRules[humanChoice] === computerChoice) {
            humanScore++;
            console.log('you win')
            return `You win! ${humanChoice} beats ${computerChoice}.`;
        }
        else {
            computerScore++;
            console.log('computer wins')
            return `You lose! ${computerChoice} beats ${humanChoice}.`;
        }
    }

// run a single round
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
console.log(`Score -> You: ${humanScore} | Computer: ${computerScore}`);
}