let maxChoice = ["paper", "rock", "scissor"];

// computer video
let aiVideo = document.getElementById("AI-video");

// user video
let userVideo = document.getElementById("player-video");

// options container rock paper scissor option
let option = document.getElementById('option');

// result text
let result = document.getElementById('resultText');

// score board
let scoreClass = document.getElementsByClassName('score-number')
let totalGames = document.getElementById("total-games");
let playerWin = document.getElementById("player-win");
let aiWin = document.getElementById("ai-win");
let draw = document.getElementById("draw");
// reset Button
let resetButton = document.getElementById("reset-button")
// for value
let scorevalue = {
    "totalGames": 0,
    "playerWin": 0,
    "aiWin": 0,
    "draw": 0
}
// =============================

// reset Button
resetButton.addEventListener('click', () => {
    // stop videos and remove src
    userVideo.pause();
    aiVideo.pause();
    userVideo.src = "";
    aiVideo.src = "";

    // clear result text
    result.textContent = "";

    // reset scores in JS 
    for (let key of Object.keys(scorevalue)) {
        scorevalue[key] = 0;
    }
    // reset scores in HTML
    for(let i = 0; i < scoreClass.length ; i++){
        scoreClass[i].textContent = 0
    }


});



// generate computer choice
let genCompChoice = () => {
    let index = Math.floor(Math.random() * maxChoice.length);
    return maxChoice[index];
};

// draw output
let outputDraw = (user, ai) => {
    scorevalue.draw++;

    userVideo.src = `./video/${user}.mp4`;
    aiVideo.src = `./video/${ai}.mp4`;

    userVideo.load();
    aiVideo.load();

    // 🎥 CONTROL SPEED HERE
    userVideo.playbackRate = 0.5; // normal = 1
    aiVideo.playbackRate = 0.5;

    userVideo.play();
    aiVideo.play();

    setTimeout(() => {
        userVideo.pause();
        aiVideo.pause();

        userVideo.src = "";
        aiVideo.src = "";
        result.style.color = "orange"
        result.textContent = "It is a Draw 🤝";
        draw.textContent = scorevalue.draw;
    }, 1500);
};


// if plawer win 
let outputPlayerWin = (user, ai) => {
    scorevalue.playerWin++;
    userVideo.src = `./video/${user}.mp4`;
    aiVideo.src = `./video/${ai}.mp4`;

    userVideo.playbackRate = 0.5; // normal = 1
    aiVideo.playbackRate = 0.5;

    userVideo.load();
    aiVideo.load();

    userVideo.play();
    aiVideo.play();

    setTimeout(() => {
        aiVideo.src = ""
        userVideo.src = ""
        result.style.color = 'yellow'
        result.textContent = "You Win 🏆 | AI Lost 💀";
        playerWin.textContent = scorevalue.playerWin
    }, 1500);
};

// if ai win 
let outputAIwin = (user, ai) => {
    scorevalue.aiWin++;
    userVideo.src = `./video/${user}.mp4`;
    aiVideo.src = `./video/${ai}.mp4`;

    userVideo.playbackRate = 0.5; // normal = 1
    aiVideo.playbackRate = 0.5;

    userVideo.load();
    aiVideo.load();

    userVideo.play();
    aiVideo.play();

    setTimeout(() => {
        aiVideo.src = ""
        userVideo.src = ""
        result.style.color = 'red'
        result.textContent = "You Lose 💀 | AI Wins 🤖🔥 ";
        aiWin.textContent = scorevalue.aiWin
    }, 1500);
};


// main game start
let playGame = (userChoice) => {
    let aiChoice = genCompChoice();

    if (userChoice === aiChoice) {
        outputDraw(userChoice, aiChoice);
    } else {
        let userWin = true;
        if (userChoice === "paper") {
            userWin = (aiChoice === "scissor") ? false : true;
        }
        else if (userChoice == "rock") {
            userWin = (aiChoice === "paper") ? false : true;
        }
        else {
            userWin = (aiChoice === "rock") ? false : true;
        }

        // call the function
        if (userWin) {
            outputPlayerWin(userChoice, aiChoice);
        } else {
            outputAIwin(userChoice, aiChoice);
        }


    }
};

// click handling (event delegation)
option.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    scorevalue.totalGames++;
    totalGames.textContent = scorevalue.totalGames
    playGame(button.value);
});
