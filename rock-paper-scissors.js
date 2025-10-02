console.log("hello, World")

let humanScore = 0;
let computerScore = 0;

//Function for computer's choice
function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3) + 1;
        if (randomNumber === 1) {
            return "rock";
        }
         else if (randomNumber === 2) {
            return "paper";
         }
         else {
            return "scissors";
         }
}

//Function for human choice 
function gethumanChoice () {
    const userInput = prompt ("Enter your choice: rock, paper, or scissors!!");
        if (userInput === null) {
            return null;
        }  
        return userInput.toLowerCase();
}

//function to play 3 rounds 
function playGame(){
    //reset score to 0 after each round
    humanScore = 0;
    computerScore = 0;

    console.log("Let's Play Rock, Paper, Scissors!");
    console.log("Play 3 Rounds!\n");
    console.log(playGame)

    //play 3 rounds
    for(let i = 1; i <= 3; i++) {
        console.log('--- Round ${i} ---');

        const humanSelection = getHumanChoice();

        //player cancels game
    if (humanSelection === null) {
        console.log("Game Cancelled!");
        return;
    } 
    }
    if (!["rock", "paper", "scissors"].includes(humanSelection)) {
        console.log("Invalid choice! Please enter rock, paper or scissors!");
        i--;
    }

    const computerSelection = getComputerChoice();

    console.log('You chose: ${humanSelection}');
    console.log('Computer chose: ${computerSelection}');

    playRound(humanSelection, computerSelection);

    console.log('Current Score - You: ${humanScore} | Computer: ${computerScore}\n');
}

//Function to play one round 
function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

//declares a tie! 
    if (humanChoice === computerChoice) {
        console.log ("It's a tie!");
        return "It's a tie!";
    }

//Human win
if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
)
{humanScore ++;
    const message = 'You win! ${humanChoice} beats ${computerChoice}';
    console.log(message);
    return message;
    }
else {
//computer win
    computerScore++;
    const message = 'You lose! ${computerChoice} beats ${humanChoice}';
    console.log(message);
    return message;
    }

if (humanScore > computerScore) {
    console.log("You win!");
    return "You win!";
}

else if (computerScore > humanScore) {
    console.log("You lose!");
    return "You lose!";
    }
else {
    console.log("Tie Game!");
    return "Tie Game!";
}

console.log("=".repeat(40));
console.log("GAME OVER!");
console.log('Final Score - You: ${humanScore} | Computer: ${computerScore}');
}