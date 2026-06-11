const handDisplay = document.getElementById("handDisplay");
const winLoseDisplay = document.getElementById("WLDisplay");
const gameDisplay = document.getElementById("GameDisplay");
const winCountDisplay = document.getElementById("WinCountDisplay");
const loseCountDisplay = document.getElementById("LoseCountDisplay");

let gamesPlayed = 0;
gameDisplay.value = "Games: " + gamesPlayed;

let hand;
let lastPick = "0";
let possibilities = ["TIE", "WIN", "LOSE"];
let winOrLose = "0";
let randomValue;

let winCount = 0;
let loseCount = 0;
winCountDisplay.value = "Wins: " + winCount;
loseCountDisplay.value = "Loses: " + loseCount;

function RockPaperScissors(hand)
{
    gamesPlayed += 1;
    gameDisplay.value = "Games: " + gamesPlayed;
    
    const randomOrPredicted = Math.floor(Math.random() * 2);
    
    if(randomOrPredicted == 1)
    {
        const botChoices = ["ROCK", "PAPER", "SCISSORS"];
        randomValue = Math.floor(Math.random() * botChoices.length);
        const selectedChoice = botChoices[randomValue]; 
        handDisplay.value = selectedChoice;
        console.log("1")
    }
    else
    {
        if(winOrLose == 2 && lastPick == "0")
        {
            randomValue = 0;
            handDisplay.value = "ROCK";
        }
        if(winOrLose == 2 && lastPick == "1")
        {
            randomValue = 1;
            handDisplay.value = "PAPER";
        }
        if(winOrLose == 2 && lastPick == "2")
        {
            randomValue = 2;
            handDisplay.value = "SCISSORS";
        }
        if(winOrLose == 1 && lastPick == "0")
        {
            randomValue = 1;
            handDisplay.value = "PAPER";
        }
        if(winOrLose == 1 && lastPick == "1")
        {
            randomValue = 2;
            handDisplay.value = "SCISSORS";
        }
        if(winOrLose == 1 && lastPick == "2")
        {
            randomValue = 0;
            handDisplay.value = "ROCK";
        }
        if(winOrLose == 0 && lastPick == "0")
        {
            randomValue = 0;
            handDisplay.value = "ROCK";
        }
        if(winOrLose == 0 && lastPick == "1")
        {
            randomValue = 1;
            handDisplay.value = "PAPER";
        }
        if(winOrLose == 0 && lastPick == "2")
        {
            randomValue = 2;
            handDisplay.value = "SCISSORS";
        }
        console.log("2")
    }

    lastPick = hand;

    winOrLose = (hand - randomValue + 3) % 3;
    winLoseDisplay.value = possibilities[winOrLose];
    if(winOrLose == "1")
    {
        winCount += 1;
        winCountDisplay.value = "Wins: " + winCount;
    }
    else if(winOrLose == "2")
    {
        loseCount += 1;
        loseCountDisplay.value = "Loses: " + loseCount;
        console.log("u suck")
    }
}
