// function to create gameboard
function Gameboard() {
  // define the amount of column and row and
  // also create board as array
  const columns = 3;
  const rows = 3;
  const board = [];

  // create 2D array as the game board
  for (let i = 0; i < rows; i++) {
    board[i] = [];
    for (let j = 0; j < columns; j++) {
      board[i].push(Grid());
    }
  }

  // define the method to get board status
  const getBoard = () => board;

  // method to mark the grid
  const markGrid = (human, row, column) => {
    // check if there is an empty grid
    if (board[row][column].getValue() !== "0") {
      console.log(board[row][column].getValue());
      console.log("The grid already taken, choose another grid!");
    } else {
      // fill the grid value with mark if empty
      board[row][column].addMark(human);
    }
  };

  // board array with value only
  const boardWithMarks = board.map((row) => row.map((grid) => grid.getValue()));

  // method to mark the grid for bot player
  const botMarkGrid = (bot) => {
    const rowIndex = boardWithMarks.findIndex((row) => row.includes("0"));
    const colIndex = boardWithMarks[rowIndex].findIndex((col) =>
      col.includes("0"),
    );

    board[rowIndex][colIndex].addMark(bot);
  };

  const displayBoard = () => boardWithMarks;

  return { getBoard, markGrid, botMarkGrid, displayBoard };
}

// function to update grid
function Grid() {
  let value = "0";

  const addMark = (player) => {
    value = player.mark;
  };

  const getValue = () => value;

  return { addMark, getValue };
}

// function to control the game
function Gameflow() {
  // initiate board
  const board = Gameboard();

  // choosing mark or place "X" on the grid to start play
  console.log("Choose mark X or O before starting to play (Type choose(mark))");

  // players property
  const players = [
    {
      name: "player one",
      type: "",
      mark: "X",
      score: 0,
    },
    {
      name: "player two",
      type: "",
      mark: "O",
      score: 0,
    },
  ];

  // create activePlayer variable for switching turn
  let activePlayer = players[0];

  // switch player function
  const switchPlayer = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };

  const getActivePlayer = () => activePlayer;

  const choose = (mark) => {
    if (mark.toLowerCase() === "x") {
      players[0].type = "human";
      players[1].type = "bot";
    } else if (mark.toLowerCase() === "o") {
      players[0].type = "bot";
      players[1].type = "human";
      // board.botMarkGrid(bot);
    } else {
      console.log("Please enter 'X' or 'O' key only!");
    }

    console.log("Start the game (type 'startGame()')");
  };

  // display score and players
  const displayScore = () => {
    console.log(
      `X(${players[0].type}): ${players[0].score} vs O(${players[1].type}): ${players[1].score}`,
    );
  };

  // winning condition
  const winCondition = () => {
    const winPattern = [
      [
        { row: 0, col: 0 },
        { row: 0, col: 1 },
        { row: 0, col: 2 },
      ],
      [
        { row: 1, col: 0 },
        { row: 1, col: 1 },
        { row: 1, col: 2 },
      ],
      [
        { row: 2, col: 0 },
        { row: 2, col: 1 },
        { row: 2, col: 2 },
      ],
      [
        { row: 0, col: 0 },
        { row: 1, col: 0 },
        { row: 2, col: 0 },
      ],
      [
        { row: 0, col: 1 },
        { row: 1, col: 1 },
        { row: 2, col: 1 },
      ],
      [
        { row: 0, col: 2 },
        { row: 1, col: 2 },
        { row: 2, col: 2 },
      ],
      [
        { row: 0, col: 0 },
        { row: 1, col: 1 },
        { row: 2, col: 2 },
      ],
      [
        { row: 0, col: 2 },
        { row: 1, col: 1 },
        { row: 2, col: 0 },
      ],
    ];

    const matchingX = (board) => {
      const matchingArr = [];
      for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
          if (board[row][col] === "X") {
            matchingArr.push({ row, col });
          }
        }
      }
      return matchingArr;
    };

    const matchingO = (board) => {
      const matchingArr = [];
      for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
          if (board[row][col] === "O") {
            matchingArr.push({ row, col });
          }
        }
      }
      return matchingArr;
    };
  };

  // start the game
  const startGame = () => {
    displayScore();
    console.log(`${getActivePlayer().mark} turn`);
    board.displayBoard();

    if (players[0].type === "bot") {
      board.botMarkGrid(players[0]);

      switchPlayer();
      board.displayBoard();
    } else {
      console.log("Choose your grid (type 'playRound(row, column)')");
    }
  };

  // round of play
  const playRound = (row, column) => {
    if (players[0].type === "human") {
      board.markGrid(players[0], row, column);

      switchPlayer();
      board.displayBoard();

      console.log(`${getActivePlayer().mark} turn`);
      board.botMarkGrid(players[1]);

      switchPlayer();
      board.displayBoard();

      winCondition();
      // win status checking
      if (board.displayBoard().includes("0")) {
        if (winPattern.some(matchingX)) {
          console.log("X win");
          players[0].score += 1;
        } else if (winPattern.some(matchingO)) {
          console.log("O win");
          players[1].score += 1;
        } else {
          return;
        }
      } else if (!board.displayBoard().includes("0")) {
        if (winPattern.some(matchingX)) {
          console.log("X win");
          players[0].score += 1;
        } else if (winPattern.some(matchingO)) {
          console.log("O win");
          players[1].score += 1;
        } else {
          console.log("Draw");
        }
      }

      console.log(`${getActivePlayer().mark} turn`);
      console.log("Choose your grid (type 'playRound(row, column)')");
    } else {
      board.markGrid(players[1], row, column);

      switchPlayer();
      board.displayBoard();

      winCondition();
      // win status checking
      if (board.includes("0")) {
        if (winPattern.some(matchingX)) {
          console.log("X win");
          players[0].score += 1;
        } else if (winPattern.some(matchingO)) {
          console.log("O win");
          players[1].score += 1;
        } else {
          return;
        }
      } else if (!board.includes("0")) {
        if (winPattern.some(matchingX)) {
          console.log("X win");
          players[0].score += 1;
        } else if (winPattern.some(matchingO)) {
          console.log("O win");
          players[1].score += 1;
        } else {
          console.log("Draw");
        }
      }

      console.log(`${getActivePlayer().mark} turn`);

      board.botMarkGrid(players[0]);

      switchPlayer();
      board.displayBoard();
      console.log(`${getActivePlayer().mark} turn`);

      console.log("Choose your grid (type 'playRound(row, column)')");
    }

    displayScore();
  };

  return { choose, startGame, playRound };
}

const game = Gameflow();
