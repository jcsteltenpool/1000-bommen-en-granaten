document.addEventListener("DOMContentLoaded", () => {

const MAX_PLAYERS = 5;

// Colors
const lightBlue = "radial-gradient(rgb(135, 206, 250), transparent 60%)";
const red = "radial-gradient(rgb(255, 0, 0), transparent 60%)";
const gold = "radial-gradient(rgb(255, 215, 0), transparent 60%)";

const pirateNames = ["Zwartbaard", "Piet", "Aadje", "Sparrow", "Haddock"];
const newButtonTexts = ["Aaarghh!", "Yo ho ho!", "Enteren!", "Ahoy!"];

function randomFrom(list) {
    return list[Math.floor(Math.random() * list.length)];
}

// Unlock players
function unlockPlayer(i) {
    // (Re)name a player
    const namePlayer = document.getElementsByClassName("namePlayer")[i];
    const playerNameInput = document.getElementsByClassName("playerNameInput")[i].value;
    namePlayer.textContent = playerNameInput === "" ? randomFrom(pirateNames) : playerNameInput;

    namePlayer.classList.remove("disabled");
    namePlayer.classList.add("bounceIn");
    setTimeout(() => {
        namePlayer.classList.remove("bounceIn");
    }, 2500);

    // Enable column and buttons
    const headerPlayer = document.getElementsByClassName("headerPlayer")[i];
    headerPlayer.classList.replace("disabled", "enabled");

    const scorePlayer = document.getElementsByClassName("scorePlayer")[i];
    scorePlayer.style.background = lightBlue;
    scorePlayer.classList.replace("disabled", "enabled");

    const column = document.getElementById(`columnPlayer${i + 1}`);
    const allButtons = [scorePlayer, ...column.querySelectorAll(".button")];
    allButtons.forEach((button) => {
        button.removeAttribute('disabled');
        button.classList.add('enabled');
    });

    document.getElementsByClassName("join")[i].textContent = randomFrom(newButtonTexts);
}

// Change score
const resetButton = document.querySelector("#resetButton");

function changeScore(i, n) {
    resetButton.removeAttribute("disabled");
    const scorePlayer = document.getElementsByClassName("scorePlayer")[i];
    const updatedScore = scorePlayer.valueAsNumber + n;
    scorePlayer.value = updatedScore;

    if (updatedScore >= 6000) {
        scorePlayer.style.background = gold;
    } else if (updatedScore >= 0) {
        scorePlayer.style.background = lightBlue;
    } else {
        scorePlayer.style.background = red;
    }
}

const scoreButtons = [["plus100", 100], ["min100", -100], ["plus1000", 1000], ["min1000", -1000], ["plus500", 500]];

for (let i = 0; i < MAX_PLAYERS; i++) {
    const p = i + 1;
    document.getElementById(`unlockPlayer${p}`).addEventListener('click', () => unlockPlayer(i));
    scoreButtons.forEach(([prefix, amount]) => {
        document.getElementById(`${prefix}Player${p}`).addEventListener('click', () => changeScore(i, amount));
    });
}

// Reset button
resetButton.addEventListener('click', () => {
    document.querySelectorAll(".scorePlayer").forEach((scorePlayer) => {
        if (!scorePlayer.disabled) {
            scorePlayer.value = 0;
            scorePlayer.style.background = lightBlue;
        }
    });
    resetButton.setAttribute('disabled', true);
});

// Hide & reveal columns 3, 4 and 5
const inputs = [];
const columns = [];
for (let p = 1; p <= MAX_PLAYERS; p++) {
    inputs.push(document.getElementById(`inputPlayer${p}`));
    columns.push(document.getElementById(`columnPlayer${p}`));
}
const addButtons = { 3: "addPlayer3", 4: "addPlayer4", 5: "addPlayer5" };
Object.keys(addButtons).forEach((k) => addButtons[k] = document.getElementById(addButtons[k]));

const scoreboard = document.querySelector(".scoreboard-container");
const scoreInputs = document.querySelectorAll("input.scorePlayer");
const h3 = document.querySelectorAll("h3");
const p = document.querySelectorAll("p");

const showInputContainer = document.getElementById("showInputContainer");
const hideInputContainer = document.getElementById("hideInputContainer");

let playerCount = 2;

// Starting point
for (let n = 3; n <= MAX_PLAYERS; n++) {
    inputs[n - 1].hidden = true;
    columns[n - 1].hidden = true;
    if (n > 3) addButtons[n].hidden = true;
}
showInputContainer.hidden = true;
hideInputContainer.hidden = true;

function setSizeClasses(count) {
    const sizes = [2, 3, 4, 5];
    sizes.forEach((s) => {
        scoreInputs.forEach((el) => el.classList.remove(`score-fontsize-${s}players`));
        h3.forEach((el) => el.classList.remove(`heading-fontsize-${s}players`));
        p.forEach((el) => el.classList.remove(`heading-fontsize-${s}players`));
    });
    scoreInputs.forEach((el) => el.classList.add(`score-fontsize-${count}players`));
    if (count >= 3) h3.forEach((el) => el.classList.add(`heading-fontsize-${count}players`));
    if (count >= 4) p.forEach((el) => el.classList.add(`heading-fontsize-${count}players`));
    scoreboard.classList.toggle("five-players", count === 5);
}

function revealPlayer(n) {
    inputs[n - 1].hidden = false;
    columns[n - 1].hidden = false;
    addButtons[n].hidden = true;
    if (n < MAX_PLAYERS) addButtons[n + 1].hidden = false;
    // From 4 players on, offer to hide the name inputs
    if (n >= 4 && showInputContainer.hidden) hideInputContainer.hidden = false;
    playerCount = n;
    setSizeClasses(n);
}

for (let n = 3; n <= MAX_PLAYERS; n++) {
    addButtons[n].addEventListener('click', () => revealPlayer(n));
}

// Hide & show all inputs
function setInputsHidden(hidden) {
    for (let n = 1; n <= playerCount; n++) inputs[n - 1].hidden = hidden;
    // Keep the "add player" button for the next player hidden together with the inputs
    if (playerCount < MAX_PLAYERS) addButtons[playerCount + 1].hidden = hidden;
    showInputContainer.hidden = !hidden;
    hideInputContainer.hidden = hidden;
}

showInputContainer.addEventListener('click', () => setInputsHidden(false));
hideInputContainer.addEventListener('click', () => setInputsHidden(true));

});
