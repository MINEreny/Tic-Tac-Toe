// Elements
const startModal = document.getElementById("startModal");
const winnerModal = document.getElementById("winnerModal");
const winnerText = document.getElementById("winnerText");
const gameBoard = document.getElementById("gameBoard");
const gameContainer = document.getElementById("gameContainer");
const helpBtn = document.getElementById("helpBtn");
const helpBox = document.getElementById("helpBox");
const currentPlayerSpan = document.getElementById("currentPlayerSpan");

// Game State
let currentPlayer = "X";
let board = [];
let currentGame = "classic";
let gameMode = "pvp";
let ultimateBoard = [];
let ultimateWinners = [];
let activeBoard = -1;

// Initialize Game
document.getElementById("startGameBtn").addEventListener("click", () => {
  currentGame = document.querySelector('input[name="game"]:checked').value;
  gameMode = document.querySelector('input[name="mode"]:checked').value;
  startModal.classList.remove("active");
  gameContainer.style.display = "block";
  initGame();
});

function initGame() {
  gameBoard.innerHTML = "";
  currentPlayer = "X";
  activeBoard = -1;
  updateCurrentPlayerDisplay();

  if (currentGame === "classic") {
    board = Array(9).fill("");
    helpBox.innerHTML = `
      <strong>Classic Tic Tac Toe Rules:</strong><br>
      • The game is played on a 3×3 grid.<br>
      • Player X always starts first.<br>
      • Players take turns placing their mark (X or O).<br>
      • The first player to get three marks in a row wins.<br>
      • Rows, columns, and diagonals all count.<br>
      • If all cells are filled and no one wins, the game is a tie.
    `;
    createClassicBoard();
  } else {
    ultimateBoard = Array(9).fill(null).map(() => Array(9).fill(""));
    ultimateWinners = Array(9).fill("");
    helpBox.innerHTML = `
      <strong>Ultimate Tic Tac Toe Rules:</strong><br>
      • The board consists of 9 small Tic Tac Toe boards.<br>
      • Each small board works like a normal Tic Tac Toe game.<br>
      • Winning a small board gives you control of that big cell.<br>
      • Your move determines which small board your opponent must play in next.<br>
      • If the target board is already won or tied, the opponent can play anywhere.<br>
      • Win three big boards in a row to win the game.<br>
      • If all boards are completed with no winner, the game ends in a tie.
    `;
    createUltimateBoard();
  }
}

// Create Boards
function createClassicBoard() {
  gameBoard.className = "classic-board";
  board.forEach((_, index) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.addEventListener("click", () => makeMove(index, cell));
    gameBoard.appendChild(cell);
  });
}

function createUltimateBoard() {
  gameBoard.className = "ultimate-board";
  
  for (let bigIndex = 0; bigIndex < 9; bigIndex++) {
    const bigCell = document.createElement("div");
    bigCell.className = "big-cell";
    bigCell.dataset.bigIndex = bigIndex;
    
    for (let smallIndex = 0; smallIndex < 9; smallIndex++) {
      const smallCell = document.createElement("div");
      smallCell.className = "small-cell";
      smallCell.dataset.bigIndex = bigIndex;
      smallCell.dataset.smallIndex = smallIndex;
      smallCell.addEventListener("click", () => makeUltimateMove(bigIndex, smallIndex, smallCell));
      bigCell.appendChild(smallCell);
    }
    
    gameBoard.appendChild(bigCell);
  }
  
  updateActiveBoards();
}

// Game Moves
function makeMove(index, cell) {
  if (board[index]) return;

  board[index] = currentPlayer;
  cell.innerText = currentPlayer;

  if (checkWinner()) {
    winnerText.innerText = `Player ${currentPlayer} Wins!`;
    winnerModal.classList.add("active");
    return;
  }

  if (board.every(cell => cell !== "")) {
    winnerText.innerText = "It's a Tie!";
    winnerModal.classList.add("active");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateCurrentPlayerDisplay();
  
  if (gameMode === "pvb" && currentPlayer === "O") {
    setTimeout(makeBotMove, 500);
  }
}

function makeUltimateMove(bigIndex, smallIndex, cell) {
  if (ultimateBoard[bigIndex][smallIndex] !== "" || ultimateWinners[bigIndex] !== "") return;
  if (activeBoard !== -1 && activeBoard !== bigIndex) return;

  ultimateBoard[bigIndex][smallIndex] = currentPlayer;
  cell.innerText = currentPlayer;

  if (checkSmallBoardWinner(bigIndex)) {
    ultimateWinners[bigIndex] = currentPlayer;
    updateBigCellDisplay(bigIndex);
  } else if (ultimateBoard[bigIndex].every(cell => cell !== "")) {
    ultimateWinners[bigIndex] = "TIE";
    updateBigCellDisplay(bigIndex);
  }

  if (checkUltimateWinner()) {
    winnerText.innerText = `Player ${currentPlayer} Wins!`;
    winnerModal.classList.add("active");
    return;
  }

  if (ultimateWinners.every(winner => winner !== "")) {
    winnerText.innerText = "It's a Tie!";
    winnerModal.classList.add("active");
    return;
  }

  activeBoard = ultimateWinners[smallIndex] === "" ? smallIndex : -1;
  updateActiveBoards();

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateCurrentPlayerDisplay();
  
  if (gameMode === "pvb" && currentPlayer === "O") {
    setTimeout(makeUltimateBotMove, 500);
  }
}

// Check Winner
function checkWinner() {
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8], // Rows
    [0,3,6],[1,4,7],[2,5,8], // Columns
    [0,4,8],[2,4,6]          // Diagonals
  ];

  return winPatterns.some(pattern =>
    pattern.every(i => board[i] === currentPlayer)
  );
}

// Controls
function restartGame() {
  winnerModal.classList.remove("active");
  initGame();
}

function backToMenu() {
  winnerModal.classList.remove("active");
  gameContainer.style.display = "none";
  startModal.classList.add("active");
}

helpBtn.addEventListener("click", () => {
  helpBox.style.display = helpBox.style.display === "block" ? "none" : "block";
});

// Bot AI
function makeBotMove() {
  const availableMoves = board.map((cell, index) => cell === "" ? index : null).filter(val => val !== null);
  if (availableMoves.length === 0) return;

  let move = findWinningMove("O") || findWinningMove("X") || availableMoves[Math.floor(Math.random() * availableMoves.length)];
  
  const cell = gameBoard.children[move];
  makeMove(move, cell);
}

function findWinningMove(player) {
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (board[a] === player && board[b] === player && board[c] === "") return c;
    if (board[a] === player && board[c] === player && board[b] === "") return b;
    if (board[b] === player && board[c] === player && board[a] === "") return a;
  }
  return null;
}

function makeUltimateBotMove() {
  const validMoves = [];
  
  for (let bigIndex = 0; bigIndex < 9; bigIndex++) {
    if (ultimateWinners[bigIndex] !== "") continue;
    if (activeBoard !== -1 && activeBoard !== bigIndex) continue;
    
    for (let smallIndex = 0; smallIndex < 9; smallIndex++) {
      if (ultimateBoard[bigIndex][smallIndex] === "") {
        validMoves.push({big: bigIndex, small: smallIndex});
      }
    }
  }
  
  if (validMoves.length === 0) return;
  
  const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
  const cell = document.querySelector(`[data-big-index="${randomMove.big}"][data-small-index="${randomMove.small}"]`);
  makeUltimateMove(randomMove.big, randomMove.small, cell);
}

// Ultimate Game Helpers
function checkSmallBoardWinner(bigIndex) {
  const smallBoard = ultimateBoard[bigIndex];
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  return winPatterns.some(pattern =>
    pattern.every(i => smallBoard[i] === currentPlayer && smallBoard[i] !== "")
  );
}

function checkUltimateWinner() {
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  return winPatterns.some(pattern =>
    pattern.every(i => ultimateWinners[i] === currentPlayer && ultimateWinners[i] !== "")
  );
}

function updateBigCellDisplay(bigIndex) {
  const bigCell = document.querySelector(`[data-big-index="${bigIndex}"]`);
  bigCell.classList.add("won");
  
  if (ultimateWinners[bigIndex] === "TIE") {
    bigCell.innerHTML = `<div class="big-winner">-</div>`;
  } else {
    bigCell.innerHTML = `<div class="big-winner">${ultimateWinners[bigIndex]}</div>`;
  }
}

function updateActiveBoards() {
  document.querySelectorAll('.big-cell').forEach((cell, index) => {
    cell.classList.remove('active');
    if (activeBoard === -1 || activeBoard === index) {
      if (ultimateWinners[index] === "") {
        cell.classList.add('active');
      }
    }
  });
}

function updateCurrentPlayerDisplay() {
  if (gameMode === "pvb" && currentPlayer === "O") {
    currentPlayerSpan.textContent = "Bot (O)";
  } else {
    currentPlayerSpan.textContent = currentPlayer;
  }
}
function updateCurrentPlayerDisplay() {
  if (gameMode === "pvb" && currentPlayer === "O") {
    currentPlayerSpan.textContent = "Bot (O)";
  } else {
    currentPlayerSpan.textContent = currentPlayer;
  }
}