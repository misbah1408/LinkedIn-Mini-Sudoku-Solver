// Allow only numbers 1–6
document
  .querySelectorAll(".sudoku-cell input:not([readonly])")
  .forEach((cell) => {
    cell.addEventListener("input", () => {
      if (!/^[1-6]$/.test(cell.value)) {
        cell.value = "";
      }
    });
  });

// Build board array from inputs
function createBoard() {
  let b = [];
  let r = [];
  let j = 0;
  document.querySelectorAll(".sudoku-cell input").forEach((cell) => {
    r.push(cell.value === "" ? "." : cell.value); // FIX: mark empty as "."
    j++;
    if (j == 6) {
      b.push(r);
      r = [];
      j = 0;
    }
  });
  return b;
}

// Sudoku solver
function solve(board) {
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[0].length; j++) {
      if (board[i][j] == ".") {
        for (let num = 1; num <= 6; num++) {
          let c = String(num);
          if (isValid(board, i, j, c)) {
            board[i][j] = c;
            if (solve(board)) return true;
            board[i][j] = ".";
          }
        }
        return false;
      }
    }
  }
  return true;
}

// Valid check
function isValid(board, row, col, c) {
  for (let i = 0; i < 6; i++) {
    if (board[i][col] == c) return false; // col check
    if (board[row][i] == c) return false; // row check
  }

  // 2x3 box check
  let boxRowStart = Math.floor(row / 2) * 2;
  let boxColStart = Math.floor(col / 3) * 3;
  for (let r = 0; r < 2; r++) {
    for (let d = 0; d < 3; d++) {
      if (board[boxRowStart + r][boxColStart + d] == c) return false;
    }
  }
  return true;
}

// Update solved board back to UI
function updateBoard(board) {
  let cells = document.querySelectorAll(".sudoku-cell input");
  let index = 0;
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 6; j++) {
      cells[index].value = board[i][j] === "." ? "" : board[i][j];
      index++;
    }
  }
}

// Solve button handler
function solveSudoku() {
  let board = createBoard();
  if (solve(board)) {
    updateBoard(board);
    console.log("Solved:", board);
  } else {
    let button = document.getElementsByClassName("modal");
    button[0].style.display = "block"
  }
}


function hideModal(){
    let button = document.getElementsByClassName("modal");
    button[0].style.display = "none"
    // console.log(button[0].style);
}

function resetBoard(){
  let cells = document.querySelectorAll(".sudoku-cell input");
  cells.forEach((cell) => cell.value = "")
  return;
}