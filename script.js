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