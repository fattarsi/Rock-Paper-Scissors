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
let gameOver = false;
selectOpponent("paperOnly");

// The (very rare) moment Bruno actually loses.
function defeatBruno()
{
    gameOver = true;

    const brunoButton = document.getElementById("brunoButton");
    brunoButton.textContent = "Bruno the Defeated";
    brunoButton.classList.add("defeated");

    showBubble("bruno", "No... NOOO! This is impossible!");

    dropGlitter();

    // Freeze the game until the page is refreshed.
    const buttons = document.querySelectorAll("button");
    for(let i = 0; i < buttons.length; i++)
    {
        buttons[i].disabled = true;
    }

    // Bruno breaks down crying, then shrugs it off, then flies away.
    brunoButton.classList.add("crying");
    cryTears(brunoButton);

    setTimeout(function()
    {
        brunoButton.classList.remove("crying");
        brunoButton.classList.add("shrug");
        showBubble("bruno", "...eh. Whatever. 🤷");
    }, 2500);

    setTimeout(function()
    {
        brunoButton.classList.remove("shrug");
        brunoButton.classList.add("flyaway");
    }, 4200);
}

// Spawn falling tears from the bottom of Bruno's button while he sobs.
function cryTears(button)
{
    let bursts = 0;
    const tearTimer = setInterval(function()
    {
        const rect = button.getBoundingClientRect();
        spawnTear(rect.left + rect.width * 0.3, rect.bottom - 20);
        spawnTear(rect.left + rect.width * 0.7, rect.bottom - 20);

        bursts += 1;
        if(bursts > 8)
        {
            clearInterval(tearTimer);
        }
    }, 250);
}

function spawnTear(x, y)
{
    const tear = document.createElement("div");
    tear.className = "tear";
    tear.style.left = x + "px";
    tear.style.top = y + "px";
    document.body.appendChild(tear);

    setTimeout(function()
    {
        tear.remove();
    }, 1200);
}

// Rain glitter from the top of the page (keeps falling until refresh).
function dropGlitter()
{
    const colors = ["#ffd700", "#ff69b4", "#00e5ff", "#7CFC00", "#ff4500", "#da70d6"];

    for(let i = 0; i < 150; i++)
    {
        const piece = document.createElement("div");
        piece.className = "glitter";

        const size = 6 + Math.random() * 8;
        piece.style.width = size + "px";
        piece.style.height = size + "px";
        piece.style.left = (Math.random() * 100) + "vw";
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = (2 + Math.random() * 3) + "s";
        piece.style.animationDelay = (Math.random() * 2) + "s";

        document.body.appendChild(piece);
    }
}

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
    // Once Bruno is defeated the game is frozen until the page is refreshed.
    if(gameOver)
    {
        return;
    }

    gamesPlayed += 1;
    gameDisplay.value = "Games: " + gamesPlayed;

    if(opponent == "paperOnly")
    {
        // Always throws paper.
        randomValue = 1;
    }
    else if(opponent == "bruno")
    {
        // Bruno cheats: he picks whatever beats your hand. You almost always lose...
        // ...but there is a 1 in 100 chance he slips up and you actually win.
        if(Math.floor(Math.random() * 100) == 0)
        {
            randomValue = (Number(hand) + 2) % 3;
        }
        else
        {
            randomValue = (Number(hand) + 1) % 3;
        }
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
        else if(opponent == "bruno")
        {
            defeatBruno();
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
