const boxes = document.querySelectorAll(".box");
const playerTurnDisplay = document.getElementById("playerTurn");
const resetButton = document.getElementById("reset");
const heading = document.querySelector("h1");
const board = document.querySelector(".board");
const scoreXDisplay = document.getElementById("scoreX");
const scoreODisplay = document.getElementById("scoreO");

let currentPlayer = "X"; 
let gameActive = true;
let scoreX = 0;
let scoreO = 0;

// Function to handle box click
function handleClick(event) {
    if (!gameActive || event.target.innerText !== "") return;

    event.target.innerText = currentPlayer; 
    
    if (checkWin(currentPlayer)) {
        heading.innerText = `Player ${currentPlayer} Wins!`;
        updateScore(currentPlayer);
        gameActive = false;
        setTimeout(autoReset, 2000); // Auto reset after 2 sec
    } else if (isDraw()) {
        heading.innerText = "It's a Draw!";
        gameActive = false;
        setTimeout(autoReset, 2000); // Auto reset after 2 sec
    } else {
        togglePlayer();
    }
}

// Function to toggle player turn
function togglePlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    playerTurnDisplay.innerText = `Player ${currentPlayer}'s Turn`;
}

// Function to check for a win
function checkWin(player) {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]  
    ];
    return winPatterns.some(pattern => 
        pattern.every(index => boxes[index].innerText === player)
    );
}

// Function to check for a draw
function isDraw() {
    return [...boxes].every(box => box.innerText === "X" || box.innerText === "O");
}

// Function to update the score
function updateScore(player) {
    if (player === "X") {
        scoreX++;
        scoreXDisplay.innerText = scoreX;
    } else {
        scoreO++;
        scoreODisplay.innerText = scoreO;
    }
}

// Auto Reset Function
function autoReset() {
    board.classList.add("board-fade-out");

    setTimeout(() => {
        boxes.forEach(box => box.innerText = ""); // Clear board
        board.classList.remove("board-fade-out");
        gameActive = true;
        currentPlayer = "X";
        heading.innerText = "Tic Tac Toe";
        playerTurnDisplay.innerText = "Player X's Turn";
    }, 1000); // Wait for animation before reset
}

// Manual Reset Function
function resetGame() {
    gameActive = true;
    boxes.forEach(box => box.innerText = "");
    currentPlayer = "X";
    heading.innerText = "Tic Tac Toe";
    playerTurnDisplay.innerText = "Player X's Turn";
    scoreX = 0;
    scoreO = 0;
    scoreXDisplay.innerText = scoreX;
    scoreODisplay.innerText = scoreO;
}

// Event Listeners
boxes.forEach(box => box.addEventListener("click", handleClick));
resetButton.addEventListener("click", resetGame);
playerTurnDisplay.innerText = "Player X's Turn";