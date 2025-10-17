let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

// Generate Random Choice of Computer Function
const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3); // Generate random values from 0 to 2
    return options[randIdx]; // Generate rock, paper, scissors randomly
};

// drawGame Function
const drawGame = () => {
    msg.innerText = "Game was Draw! Play Again";
    msg.style.backgroundColor = "powderblue";
    msg.style.color = "black";
};

// capitalize Function
const capitalizeFirst = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
}


// showWinner Function
const showWinner = (userWin, userChoice, compChoice) => {

    userChoice = capitalizeFirst(userChoice); // First letter capital in userChoice
    compChoice = capitalizeFirst(compChoice); // First letter capital in compChoice

    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "#7fff00";
        msg.style.color = "black";
    }else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Lose! ${compChoice} beats your ${userChoice}` ;
        msg.style.backgroundColor = "red";
        msg.style.color = "black";
    }
};
const playGame = (userChoice) => {
    // Generate User Choice
    console.log("User choice = ", userChoice);

    // Generate Computer Choice
    const compChoice = genCompChoice();
    console.log("Computer choice = ", compChoice);

    // All Conditions

    // (1) Draw Condition
    if(userChoice === compChoice) {
        drawGame();
    }
    // (2) Win Conditions
    else {
        let userWin = true;
        if(userChoice === "rock"){
            // Computer can choose - paper / scissors
            userWin = compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper"){
            // Computer can choose - rock / scissors
            userWin = compChoice === "rock" ? true : false;
        }
        else if(userChoice === "scissors"){
            //Computer can choose - rock / paper
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click",() => {
       const userChoice = choice.getAttribute("id");
       playGame(userChoice);
    });
});