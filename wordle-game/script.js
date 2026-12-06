let words = [
    "About",
    "Adieu",
    "Admin",
    "Admit",
    "Adopt",
    "After",
    "Album",
    "Alter",
    "Amber",
    "Angel",
    "Anger",
    "Angle",
    "Apart",
    "Argue",
    "Arise",
    "Audio",
    "Avoid",
    "Bacon",
    "Badge",
    "Basic",
    "Beach",
    "Beard",
    "Beast",
    "Begin",
    "Being",
    "Below",
    "Bible",
    "Black",
    "Board",
    "Bored",
    "Brain",
    "Brave",
    "Bread",
    "Carol",
    "Chair",
    "Chaos",
    "Clean",
    "Clear",
    "Clone",
    "Cloud",
    "Coach",
    "Cough",
    "Cream",
    "Cupid",
    "Daily",
    "Daisy",
    "Dance",
    "Death",
    "Dough",
    "Drama",
    "Dream",
    "Drive",
    "Early",
    "Earth",
    "Eight",
    "Equal",
    "Faith",
    "Field",
    "Force",
    "Forum",
    "Fruit",
    "Given",
    "Globe",
    "Glove",
    "Great",
    "Guard",
    "Heart",
    "Honey",
    "Human",
    "Irate",
    "Judge",
    "Knife",
    "Later",
    "Laugh",
    "Layer",
    "Lemon",
    "Light",
    "Liver",
    "Local",
    "Lover",
    "Magic",
    "Major",
    "Mango",
    "Metal",
    "Meter",
    "Money",
    "Mouse",
    "Mouth",
    "Music",
    "Ninja",
    "Noisy",
    "Often",
    "Order",
    "Organ",
    "Other",
    "Pasta",
    "Peach",
    "Phone",
    "Pilot",
    "Pitch",
    "Place",
    "Plain",
    "Plant",
    "Plate",
    "Point",
    "Power",
    "Quran",
    "Range",
    "River",
    "Royal",
    "Scare",
    "Scarf",
    "Shine",
    "Shout",
    "Sight",
    "Smile",
    "Smoke",
    "Solid",
    "Sound",
    "South",
    "Space",
    "Spade",
    "Stone",
    "Sugar",
    "Super",
    "Sushi",
    "Table",
    "Tiger",
    "Toads",
    "Today",
    "Touch",
    "Train",
    "Trend",
    "Tulip",
    "Uncle",
    "Under",
    "Vague",
    "Vegan",
    "Watch",
    "Water",
    "Weary",
    "Whale",
    "White",
    "Woman",
    "Young",
    "Youth",
    "Zebra",
    "Zesty",
];

// select from the HTMl elements
let container = document.querySelector(".container");
let winScreen = document.querySelector(".win-screen");
let submitBtn = document.querySelector(".submit");
// game related variables
let inputBox;
let inputCount, inputRow, tryCount;
let backSpaceCount = 0;
let randWord, finalWord;

submitBtn.addEventListener("click", () => {
    if (inputCount === 5){
        validateWord();
    } else{
        alert("Word must be 5 letters!!")
    }
});

// detect whether touch device being used
const isTouchDevice = () => {
    try{
        // create a touch event
        document.createEvent("TouchEvent");
        return true;
    } catch(e) {
        return false;
    }
};

// game start function
const startGame = () => {
    // hide widnow screen 
    winScreen.classList.add("hide");
    // clear the game container
    container.innerHTML = "";
    inputCount = 0;
    tryCount = 0;
    finalWord = "";
    if (isTouchDevice()){
        submitBtn.classList.remove("hide")
    }

    // create the game grid
    for (let i=0; i<6; i++){
        // element for each row
        let inputGroup = document.createElement("div");
        inputGroup.classList.add("input-group");
        // boxes inside the row
        for (let j=0; j<5; j++){
            // add input box on current row
            inputGroup.innerHTML += `<input type="text" class="input-box" onkeyup="checker(event)" maxlength="1" disabled>`;
        }
        // add it to game container window
        container.appendChild(inputGroup);
    }
    // select all rows
    inputRow = document.querySelectorAll(".input-group");
    // select input box elements
    inputBox = document.querySelectorAll(".input-box");
    // enable first input of first row
    updateDivConfig(inputRow[0].firstElementChild, false);
    randWord = getRandomWord();
    console.log(randWord);
};    

// get a random word
const getRandomWord = () => 
    words[Math.floor(Math.random() * words.length)].toUpperCase();
    // enable/disable input box 
    const updateDivConfig = (element, disabledStatus) => {
        // set disabled status
        element.disabled = disabledStatus;
        if (!disabledStatus){
            // put coursor focus on input
            element.focus();
    }
};

// checker to handle input and backspace
const checker = (e) => {
    let currentInputs = inputRow[tryCount].querySelectorAll(".input-box");

    // empty input and backspace pressed
    if (e.key == "Backspace" || e.inputType === "deleteContentBackward"){
        if (inputCount > 0){
            // event handling to clear previous boxes and shift cursor
            if (e.target.value === "" && e.target.previousElementSibling){
                updateDivConfig(e.target, true);
                inputCount -= 1;
                let prev = e.target.previousElementSibling;
                prev.value = "";
                updateDivConfig(prev, false);
                finalWord = finalWord.substring(0, finalWord.length - 1);
                return false;
            }
            // remove last chracter from the word
            finalWord = finalWord.substring(0, finalWord.length-1);
            updateDivConfig(e.target, true);
            e.target.value = "";
            inputCount -= 1;
            // if already on first box then enable it
            if (e.target.previousElementSibling){
                updateDivConfig(e.target.previousElementSibling, false);
                return false;
            }
        } else{
            updateDivConfig(e.target, false);
        }
        return false;
    }

    // value typed into box and then disable the box
    let value = e.target.value.toUpperCase();
    e.target.value = value
    
    // check if 1 character
    if (value.length == 1){
        // not more than 5 words and backspace not pressed
        if (inputCount <=4 && e.key != "Backspace"){
            finalWord += value;
            updateDivConfig(e.target, true);
            inputCount += 1;
            // if not so enable the next input box
            if (inputCount < 5 && e.target.nextElementSibling){
                updateDivConfig(e.target.nextElementSibling, false);
            }
        }
    }
};

// game comparison logic
const validateWord = async() => {
    // get the row currently in play
    let currentInputs = inputRow[tryCount].querySelectorAll(".input-box");
    // final word from current input box to prevent mismatche
    finalWord = "";
    currentInputs.forEach(box => finalWord += box.value.toUpperCase());

    if (finalWord.length < 5) {
        alert("Word must be 5 letters!!");
        if (isTouchDevice()) {
            submitBtn.classList.remove("hide");
        }
        return false;
    }

    let failed = false;
    // word exists check
    try{
        const response = await fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${finalWord.toLowerCase()}`
        );
        if (!response.ok) {
            alert("Sorry, the word does not exist.");
            failed = true;
        }
    } catch (error){
        alert("Unable to validate the word.");
    }
    // terminate if not exist
    if (failed) {
        // restore submit button visibility on touch devices if validation fails
        if (isTouchDevice()) {
            submitBtn.classList.remove("hide");
        }
        return false;
    }
    // track words in correct position
    let successCount = 0;
    // prevent duplication
    let letterCount = {};
    // loop through random word
    for (let i in randWord){
        if (finalWord[i] == randWord[i]){
            // change color if correct
            currentInputs[i].classList.add("correct");
            successCount++;
        // letter not in correct position
        // but can exist somewhere within the random word 
        }else {
            // activate the exists class
            letterCount[randWord[i]] = (letterCount[randWord[i]] || 0) + 1;
        }
    }
    for (let i in randWord){
        if (finalWord[i] == randWord[i]){
            continue;
        }else if (letterCount[finalWord[i]] > 0){
            currentInputs[i].classList.add("exists");
            letterCount[finalWord[i]]--;
        }else {
            currentInputs[i].classList.add("incorrect");
        }
    }
    // tracking the user attempts
    tryCount += 1;
    if (successCount == 5){
        setTimeout(() => {
            winScreen.classList.remove("hide");
            // display number of guesses
            winScreen.innerHTML = `<span>Total guesses: ${tryCount}</span>
                                   <button onclick="startGame()">New Game</button>`;
        }, 1000);
    // reset counter for next row    
    } else {
        inputCount = 0;
        finalWord = "";
        // all avaiable attempts used
        if (tryCount == 6){
            tryCount = 0;
            winScreen.classList.remove("hide");
            // loosing message display
            winScreen.innerHTML = `<span>You lose!</span>
                                <button onclick="startGame()">New Game</button>`;
            return false;
        }
        // enable first box of next row
        updateDivConfig(inputRow[tryCount].firstElementChild, false);
    }
    inputCount = 0;
};

window.onload = startGame;