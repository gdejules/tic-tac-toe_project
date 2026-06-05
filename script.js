// function to create gameboard
function Gameboard() {
  // define the amount of column and row and
  // also create board as array
  const column = 3;
  const row = 3;
  const board = [];

  // create 2D array as the game board
  for (let i = 0; i < column; i++) {
    board[i] = [];
    for (let j = 0; j < row; j++) {
      board[i][j] = [];
    }
  }

  // define the method to get board status
  const getBoard = () => board;

  // method to mark the grid
  const markGrid = (player, column, row) => {
    // determine available grid(s)
    // const availableGrids = board
    //   .filter((column) => column[row].getValue === 0)
    //   .map((column) => column[row]);

    // exit if no grid available
    // if (!availableGrids.length) return;

    if (!board[column][row]) {
      return;
    } else {
      board[column][row] = player.mark;
    }
  };

  return { getBoard, markGrid };
}

// function to update grid

// function to create players
/*
function Players(mark) {
  // const playerOne = () => {
  //   const mark = "X";
  //   let score = 0;
  // };

  // const playerTwo = () => {
  //   const mark = "O";
  //   let score = 0;
  // };
  const man;
  const bot;

  if (mark.toLowercase() === "x") {
    man = playerOne;
    const bot = playerTwo;
  }
  if (mark.toLowercase() === "o") {
    const man = playerTwo;
    const bot = playerOne;
  } else {
    console.log("Please enter 'X' or 'O' key only!");
  }
} */

// function to control the game
