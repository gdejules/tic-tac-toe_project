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
    if (board[row][column].getValue() != "0") {
      console.log("The grid already taken, choose another grid!");
    } else {
      // fill the grid value with mark if empty
      board[row][column].addMark(human);
    }
  };

  // method to mark the grid for bot player
  const botMarkGrid = (bot) => {
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < columns; j++) {
        if (board[i][j].getValue() == "0") {
          board[i][j].addMark(bot);
          return;
        }
      }
    }
  };

  const displayBoard = () => {
    const boardWithMarks = board.map((row) =>
      row.map((grid) => grid.getValue()),
    );
    console.log(boardWithMarks);
    return boardWithMarks;
  };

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
  let textDisplay = "Choose X or O to start the game";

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

    const hasWin = (boardState, mark) =>
      winPattern.some((pattern) =>
        pattern.every(({ row, col }) => boardState[row][col] === mark),
      );

    return { winPattern, hasWin };
  };

  const getWinner = (boardState) => {
    if (winCondition().hasWin(boardState, "X")) return "X";
    if (winCondition().hasWin(boardState, "O")) return "O";
    return null;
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
      const currentBoard = board.displayBoard();
      const winner = getWinner(currentBoard);

      // win status checking
      if (currentBoard.some((row) => row.some((grid) => grid === "0"))) {
        if (winner === "X") {
          console.log("X win");
          players[0].score += 1;
        } else if (winner === "O") {
          console.log("O win");
          players[1].score += 1;
        } else {
          console.log(`${getActivePlayer().mark} turn`);
          console.log("Choose your grid (type 'playRound(row, column)')");
          return;
        }
      } else {
        if (winner === "X") {
          console.log("X win");
          players[0].score += 1;
        } else if (winner === "O") {
          console.log("O win");
          players[1].score += 1;
        } else {
          console.log("Draw");
        }
      }
    } else {
      board.markGrid(players[1], row, column);

      switchPlayer();
      const currentBoard = board.displayBoard();
      const winner = getWinner(currentBoard);

      // win status checking
      if (currentBoard.some((row) => row.some((grid) => grid === "0"))) {
        if (winner === "X") {
          console.log("X win");
          players[0].score += 1;
        } else if (winner === "O") {
          console.log("O win");
          players[1].score += 1;
        } else {
          console.log(`${getActivePlayer().mark} turn`);

          board.botMarkGrid(players[0]);

          switchPlayer();
          board.displayBoard();
          console.log(`${getActivePlayer().mark} turn`);

          console.log("Choose your grid (type 'playRound(row, column)')");
          return;
        }
      } else {
        if (winner === "X") {
          console.log("X win");
          players[0].score += 1;
        } else if (winner === "O") {
          console.log("O win");
          players[1].score += 1;
        } else {
          console.log("Draw");
        }
      }
    }

    displayScore();
  };

  return { textDisplay, players, choose, startGame, playRound };
}

// object to handle display/DOM logic
function ScreenController() {
  const body = document.querySelector("body");
  const container = document.querySelector("#container");
  const scoreBoard = document.createElement("div");
  scoreBoard.className = "score";
  const textDisplay = document.createElement("div");
  textDisplay.className = "text-display";
  const boardDisplay = document.createElement("div");
  boardDisplay.className = "game-board";
  const winnerDisplay = document.createElement("div");
  winnerDisplay.className = "announcement";
  winnerDisplay.setAttribute("data-status", "hidden");

  // initiate game flow
  const game = Gameflow();
  const players = game.players;
  textDisplay.textContent = `${game.textDisplay}`;

  // create UI for the board
  const makeBoard = () => {
    // set number of box grid for the board
    const totalItems = 9;

    // set board styling
    boardDisplay.style.display = "grid";
    boardDisplay.style.gridTemplateColumns = `repeat(3, 1fr)`;
    boardDisplay.style.gridTemplateRows = `repeat(3, 1fr)`;
    boardDisplay.style.gap = "4px";
    boardDisplay.style.backgroundColor = "lightgray";
    boardDisplay.style.width = "308px";
    boardDisplay.style.height = "308px";

    // create grid items
    for (let i = 1; i <= totalItems; i++) {
      let item = document.createElement("button");
      item.className = `grid${i}`;
      item.style.backgroundColor = "aliceblue";
      item.style.height = "100px";
      item.style.border = "none";
      boardDisplay.appendChild(item);
    }

    // set score board display
    scoreBoard.style.display = "flex";
    scoreBoard.style.gap = "24px";

    // create X and O token button
    const xBtn = document.createElement("button");
    xBtn.textContent = `${players[0].mark} - ${players[0].score}`;
    xBtn.setAttribute("data-action", "X");
    xBtn.setAttribute("data-button", "token");
    const oBtn = document.createElement("button");
    oBtn.textContent = `${players[1].mark} - ${players[1].score}`;
    oBtn.setAttribute("data-action", "O");
    oBtn.setAttribute("data-button", "token");

    // add token buttons to scoreboard
    scoreBoard.appendChild(xBtn);
    scoreBoard.appendChild(oBtn);

    // add event listener to token buttons
    container.addEventListener("click", (e) => {
      const token = document.querySelectorAll('[data-button="token"]');
      console.log("score clicked");
      const xBtn = e.target.closest('[data-action="X"]');
      const oBtn = e.target.closest('[data-action="O"]');

      if (xBtn) {
        console.log("X clicked");
        xBtn.classList.add("is-clicked");
        game.choose("x");
        game.textDisplay =
          "X turn. Start the game by choosing one of the grids";
        textDisplay.textContent = `${game.textDisplay}`;
        // this.disabled = true;
        // oBtn.disabled = true;
      }

      if (oBtn) {
        console.log("O clicked");
        oBtn.classList.add("is-clicked");
        game.choose("o");
        game.textDisplay = "X turn";
        textDisplay.textContent = `${game.textDisplay}`;
        // this.disabled = true;
        // xBtn.disabled = true;
      }
    });
  };

  container.appendChild(scoreBoard);
  container.appendChild(textDisplay);
  container.appendChild(boardDisplay);
  container.appendChild(winnerDisplay);

  return { scoreBoard, textDisplay, boardDisplay, winnerDisplay, makeBoard };
}

const gameBoard = ScreenController();
gameBoard.makeBoard();
