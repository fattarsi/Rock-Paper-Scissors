const opponentDisplay = document.getElementById("opponentDisplay");
const handDisplay = document.getElementById("handDisplay");
const winLoseDisplay = document.getElementById("WLDisplay");
const gameDisplay = document.getElementById("GameDisplay");
const winCountDisplay = document.getElementById("WinCountDisplay");
const loseCountDisplay = document.getElementById("LoseCountDisplay");
const scissorsButton = document.getElementById("scissorsButton");

let gamesPlayed = 0;
gameDisplay.value = "Games: " + gamesPlayed;

let possibilities = ["TIE", "WIN", "LOSE"];
let winOrLose = "0";
let randomValue;

let winCount = 0;
let loseCount = 0;
winCountDisplay.value = "Wins: " + winCount;
loseCountDisplay.value = "Loses: " + loseCount;

const botNames = ["ROCK", "PAPER", "SCISSORS"];

// Snarky things the punching bag says every time you beat it.
const punchingBagTaunts = [
    "Wow, you beat a literal punching bag. Proud?",
    "Congratulations. A bag of sand also loses to you.",
    "You win! Tell your friends. Or don't, it's embarrassing.",
    "Incredible. Truly the bare minimum.",
    "Yay. You. Did. It. (slow clap)",
    "I let you win. Obviously."
];

// Bruno gloats every time he beats you (which is always).
const brunoTaunts = [
    "Undefeated for a reason. Sit down.",
    "Did you really think you had a chance?",
    "Too easy. Try again, I dare you.",
    "Another one for the trophy shelf.",
    "I could do this with my eyes closed.",
    "Better luck never, champ."
];

let opponent = "paperOnly";
let bubbleTimeout;
selectOpponent("paperOnly");

// Pop a speech bubble out of the given opponent's button.
function showBubble(name, message)
{
    const bubble = document.getElementById("bubble-" + name);
    if(!bubble)
    {
        return;
    }

    bubble.textContent = message;
    bubble.classList.add("show");

    clearTimeout(bubbleTimeout);
    bubbleTimeout = setTimeout(function()
    {
        bubble.classList.remove("show");
    }, 3000);
}

function selectOpponent(name)
{
    opponent = name;

    // Clear any visible speech bubbles when switching opponents.
    clearTimeout(bubbleTimeout);
    const bubbles = document.getElementsByClassName("bubble");
    for(let i = 0; i < bubbles.length; i++)
    {
        bubbles[i].classList.remove("show");
    }

    if(name == "paperOnly")
    {
        opponentDisplay.value = "Paper Only";
    }
    else if(name == "bruno")
    {
        opponentDisplay.value = "Bruno the Undefeated";
    }
    else if(name == "punchingBag")
    {
        opponentDisplay.value = "The Punching Bag";
    }

    // The scissors button only runs away from the Paper Only opponent,
    // because scissors is the ONLY move that can beat paper.
    if(name == "paperOnly")
    {
        scissorsButton.style.position = "relative";
    }
    else
    {
        scissorsButton.style.position = "";
        scissorsButton.style.left = "";
        scissorsButton.style.top = "";
    }
}

// Make the scissors button dodge the cursor when playing Paper Only.
function dodgeScissors()
{
    if(opponent != "paperOnly")
    {
        return;
    }

    const maxX = window.innerWidth - scissorsButton.offsetWidth - 20;
    const maxY = window.innerHeight - scissorsButton.offsetHeight - 20;

    const newX = Math.floor(Math.random() * maxX) - maxX / 2;
    const newY = Math.floor(Math.random() * maxY) - maxY / 2;

    scissorsButton.style.left = newX + "px";
    scissorsButton.style.top = newY + "px";
}

scissorsButton.addEventListener("mouseover", dodgeScissors);
scissorsButton.addEventListener("focus", dodgeScissors);

function RockPaperScissors(hand)
{
    gamesPlayed += 1;
    gameDisplay.value = "Games: " + gamesPlayed;

    if(opponent == "paperOnly")
    {
        // Always throws paper.
        randomValue = 1;
    }
    else if(opponent == "bruno")
    {
        // Bruno cheats: he picks whatever beats your hand. You always lose.
        randomValue = (Number(hand) + 1) % 3;
    }
    else if(opponent == "punchingBag")
    {
        // The punching bag picks whatever loses to your hand. You always win.
        randomValue = (Number(hand) + 2) % 3;
    }

    handDisplay.value = botNames[randomValue];

    winOrLose = (hand - randomValue + 3) % 3;
    winLoseDisplay.value = possibilities[winOrLose];

    if(winOrLose == "1")
    {
        winCount += 1;
        winCountDisplay.value = "Wins: " + winCount;

        if(opponent == "punchingBag")
        {
            const taunt = punchingBagTaunts[Math.floor(Math.random() * punchingBagTaunts.length)];
            showBubble("punchingBag", taunt);
        }
    }
    else if(winOrLose == "2")
    {
        loseCount += 1;
        loseCountDisplay.value = "Loses: " + loseCount;

        if(opponent == "bruno")
        {
            const taunt = brunoTaunts[Math.floor(Math.random() * brunoTaunts.length)];
            showBubble("bruno", taunt);
        }
    }
}
