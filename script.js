// function to create gameboard
function GameGrid() {
  // define the amount of column and row and
  // also create board as array
  const column = 3;
  const row = 3;
  const grid = [];

  // create 2D array as the game board
  for (let i = 0; i < column; i++) {
    grid[i] = [];
    for (let j = 0; j < row; j++) {
      grid[i][j] = [];
    }
  }

  const getGrid = () => grid;

  const markGrid = (player, column, row) => {
    const availableCells = grid
      .filter((column) => column[row].getValue === 0)
      .map((column) => column[row]);

    if (!availableCells.length) return;
  };
}

// function to update board

// function to create players

// function to control the game
