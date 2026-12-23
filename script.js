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
        return "s";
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