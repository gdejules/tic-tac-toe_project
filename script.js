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
    // check if there is an empty grid
    if (board[column][row] != "") {
      console.log("The grid already taken, choose another grid!");
    } else {
      // fill the grid value with mark if empty
      board[column][row] = player.mark;
    }
  };

  return { getBoard, markGrid };
}

// function to update grid

// function to create players
function Players(mark) {
  // create object for the two players
  const human = () => {
    const mark = "";
    const score = 0;
    return { mark, score };
  };
  const bot = () => {
    const mark = "";
    const score = 0;
    return { mark, score };
  };

  if (mark.toLowerCase() === "x") {
    human.mark = "X";
    bot.mark = "O";
  }
  if (mark.toLowerCase() === "o") {
    human.mark = "O";
    bot.mark = "X";
  } else {
    console.log("Please enter 'X' or 'O' key only!");
  }

  const getHuman = () => human;
  const getBot = () => bot;

  return { getHuman, getBot };
}

// function to control the game
function Gameflow() {}

const game = Gameboard();
