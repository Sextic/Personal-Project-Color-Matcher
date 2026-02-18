//---DOM Elements--//

const colorCode = document.getElementById("colorCode");
const options = document.getElementById("options");
const colorBoxes = document.querySelectorAll(".color-box");
const messageEL = document.getElementById("message");
const scoreEL = document.getElementById("score");
const roundEL = document.getElementById("round");
const nextBtn = document.getElementById("nextBtn");
const playAgainBtn = document.getElementById("playAgainBtn");


//---Game state---//
const totalRounds = 10;
let currentRound = 1;
let score = 0;
let correctIndex = 0;
let answered = false;


function randomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return 'rgb(' + r + ',' + g + ',' + b + ')';
}

function setupRound() {
    answered = false;
    messageEL.textContent = '';
    nextBtn.classList.add('hidden');

    //---Generate 3 random colors---//
    const colors = [];
    for (let i = 0; i < 3; i++) {
        colors.push(randomColor());
    }

    //---Pick one as the correct answer---/
    correctIndex = Math.floor(Math.random() * 3);

    // Display the RGB code
    colorCode.textContent = colors[correctIndex];

    //---Set box colors and reset styles
    colorBoxes.forEach((box, index) => {
        box.style.backgroundColor = colors[index];
        box.classList.remove('correct', 'wrong', 'disabled');
    });

    // Update round display
    roundEL.textContent = currentRound;
}

function handleAnswer(selectedIndex) {
    if (answered) return;
    answered = true;

    // Disable all boxes
    colorBoxes.forEach(box => box.classList.add('disabled'));

    // Always highlight the correct answer
    colorBoxes[correctIndex].classList.add('correct');

    if (selectedIndex === correctIndex) {
        score++;
        scoreEL.textContent = score;
        messageEL.textContent = 'Correct!';
        messageEL.style.color = '#2ecc71';
    } else {
        colorBoxes[selectedIndex].classList.add('wrong');
        messageEL.textContent = 'Wrong! That was the right one.';
        messageEL.style.color = '#e74c3c';
    }

    // Show next or finish
    if (currentRound < totalRounds) {
        nextBtn.classList.remove('hidden');
    } else {
        messageEL.textContent += ' Final Score: ' + score + ' / ' + totalRounds;
        playAgainBtn.classList.remove('hidden');
    }
}

function resetGame() {
    currentRound = 1;
    score = 0;
    answered = false;
    scoreEL.textContent = '0';
    playAgainBtn.classList.add('hidden');
    setupRound();
}

// --- Event Listeners ---
colorBoxes.forEach((box, index) => {
    box.addEventListener('click', () => handleAnswer(index));
});

nextBtn.addEventListener('click', () => {
    currentRound++;
    setupRound();
});

playAgainBtn.addEventListener('click', resetGame);

// --- Start the game ---
setupRound();