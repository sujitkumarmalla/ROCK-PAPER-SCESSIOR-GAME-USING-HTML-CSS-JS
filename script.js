
let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScoreSpan = document.querySelector("#x");
const compScoreSpan = document.querySelector("#y");

const getCompChoice = () => {
    let option = ["rock", "paper", "scissors"];
    const ranIdx = Math.floor(Math.random() * 3);
    return option[ranIdx];
};

const drawGame = () => {
    console.log("Game was draw");
    msg.innerText = "It's a Draw! Play Again.";
    msg.style.backgroundColor = "black";
    msg.style.color = "white";
};

const showWinner = (userWin, userchoice, compChoice) => {
    if (userWin) {
        console.log("You won");
        userScore++;
        userScoreSpan.innerText = userScore;
        msg.innerText = `You Won! Your ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        msg.style.color = "white";
    } else {
        console.log("Computer won");
        compScore++;
        compScoreSpan.innerText = compScore;
        msg.innerText = `You Lost! Computer's ${compChoice} beats ${userchoice}`;
        msg.style.backgroundColor = "red";
        msg.style.color = "white";
    }
};

const playGame = (userchoice) => {
    console.log("User choice =", userchoice);
    const compChoice = getCompChoice();
    console.log("Comp choice =", compChoice);

    if (userchoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userchoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userchoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else { // scissors
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userchoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    });
});

