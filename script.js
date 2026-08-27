const boardElement = document.getElementById("board");
const statusText = document.getElementById("status");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

// Winning combinations
const winCombos = [
  [0,1,2], [3,4,5], [6,7,8], // rows
  [0,3,6], [1,4,7], [2,5,8], // cols
  [0,4,8], [2,4,6]           // diagonals
];

function createBoard() {
  boardElement.innerHTML = "";
  board.forEach((cell, index) => {
    const cellDiv = document.createElement("div");
    cellDiv.classList.add("cell");
    cellDiv.setAttribute("data-index", index);
    
    if (cell !== "") {
      cellDiv.classList.add("filled");
      cellDiv.classList.add(cell === 'X' ? 'filled-x' : 'filled-o'); // Add X or O specific class
    }

    cellDiv.addEventListener("click", handleMove);
    
    const cellContent = document.createElement("div");
    cellContent.classList.add("cell-content");
    cellContent.textContent = cell;
    cellDiv.appendChild(cellContent);

    boardElement.appendChild(cellDiv);
  });
}

function handleMove(e) {
  const index = e.target.getAttribute("data-index");
  
  if (!gameActive || board[index] !== "") return;

  board[index] = currentPlayer;
  createBoard();
  if (checkWinner()) {
    statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
    gameActive = false;
  } else if (!board.includes("")) {
    statusText.textContent = "It's a Draw!";
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
  }
}

function checkWinner() {
  return winCombos.some(combo => {
    const [a, b, c] = combo;
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's Turn";
  createBoard();
}

createBoard();
