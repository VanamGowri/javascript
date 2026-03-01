function play(userChoice) {

    let choices = ["rock", "paper", "scissors"];

    let computerChoice = choices[Math.floor(Math.random() * 3)];

    document.getElementById("user").innerText = "You chose: " + userChoice;
    document.getElementById("computer").innerText = "Computer chose: " + computerChoice;

    if (userChoice === computerChoice) {
        document.getElementById("result").innerText = "It's a Draw!";
    }
    else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        document.getElementById("result").innerText = "You Win!";
    }
    else {
        document.getElementById("result").innerText = "Computer Wins!";
    }
}
