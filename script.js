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
      return false;
    }

    // fill the grid value with mark if empty
    board[row][column].addMark(human);
    return true;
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

  const resetBoard = () => {
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < columns; j++) {
        board[i][j] = Grid();
      }
    }
  };

  return { getBoard, markGrid, botMarkGrid, displayBoard, resetBoard };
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
      const moved = board.markGrid(players[0], row, column);
      if (!moved) return;

      const currentBoard = board.displayBoard();
      let winner = getWinner(currentBoard);

      if (winner !== null) {
        console.log("X win");
        players[0].score += 1;
        displayScore();
        return;
      }

      if (!currentBoard.some((row) => row.some((grid) => grid === "0"))) {
        console.log("Draw");
        displayScore();
        return;
      }

      switchPlayer();
      board.displayBoard();

      console.log(`${getActivePlayer().mark} turn`);
      board.botMarkGrid(players[1]);

      switchPlayer();
      const boardAfterBot = board.displayBoard();
      winner = getWinner(boardAfterBot);

      if (winner !== null) {
        if (winner === "X") {
          console.log("X win");
          players[0].score += 1;
        } else if (winner === "O") {
          console.log("O win");
          players[1].score += 1;
        }
      } else if (
        !boardAfterBot.some((row) => row.some((grid) => grid === "0"))
      ) {
        console.log("Draw");
      } else {
        console.log(`${getActivePlayer().mark} turn`);
        console.log("Choose your grid (type 'playRound(row, column)')");
        displayScore();
        return;
      }
    } else {
      const moved = board.markGrid(players[1], row, column);
      if (!moved) return;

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

  const reset = () => {
    activePlayer = players[0];
  };

  return {
    board,
    players,
    choose,
    startGame,
    getActivePlayer,
    playRound,
    getWinner,
    reset,
  };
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

  // winner div section to show winner announcement
  // and start and restart buttons after game over
  const endOfGameContents = document.createElement("div");
  endOfGameContents.id = "endgame-contents";
  const winnerDisplay = document.createElement("div");
  winnerDisplay.className = "announcement";
  winnerDisplay.textContent = "winner announced here";
  const restartBtns = document.createElement("div");
  restartBtns.className = "restart-buttons";
  const restartSession = document.createElement("button");
  restartSession.className = "restart-session";
  restartSession.textContent = "Restart session";
  const restartGame = document.createElement("button");
  restartGame.className = "restart-game";
  restartGame.textContent = "Restart game";
  restartBtns.prepend(restartGame);
  restartBtns.prepend(restartSession);
  endOfGameContents.appendChild(winnerDisplay);
  endOfGameContents.appendChild(restartBtns);

  // initiate game flow
  const game = Gameflow();
  const players = game.players;

  // set score board display
  scoreBoard.style.display = "flex";
  scoreBoard.style.gap = "24px";

  // create X and O token button
  const xBtn = document.createElement("button");
  xBtn.textContent = `${players[0].mark} - ${players[0].score}`;
  xBtn.setAttribute("id", "btnX");
  xBtn.setAttribute("data-button", "tokenX");
  const oBtn = document.createElement("button");
  oBtn.textContent = `${players[1].mark} - ${players[1].score}`;
  oBtn.setAttribute("id", "btnO");
  oBtn.setAttribute("data-button", "tokenO");

  let chosenToken = null;
  let row = null;
  let col = null;

  // add token buttons to scoreboard
  scoreBoard.appendChild(xBtn);
  scoreBoard.appendChild(oBtn);

  // create UI for the board
  const updateBoard = () => {
    textDisplay.textContent = "Choose X or O to start the game";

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
      item.id = `grid-${i}`;
      item.className = "grid-button";
      item.style.backgroundColor = "aliceblue";
      item.style.height = "100px";
      item.style.border = "none";
      boardDisplay.appendChild(item);
    }

    const btnX = document.getElementById("btnX");
    const btnO = document.getElementById("btnO");

    // let didPlayerWin = false;

    // add event listener to token buttons
    container.addEventListener("click", (e) => {
      const xBtn = e.target.closest('[data-button="tokenX"]');
      const oBtn = e.target.closest('[data-button="tokenO"]');
      const oneBtn = e.target.closest("#grid-1");
      const twoBtn = e.target.closest("#grid-2");
      const threeBtn = e.target.closest("#grid-3");
      const fourBtn = e.target.closest("#grid-4");
      const fiveBtn = e.target.closest("#grid-5");
      const sixBtn = e.target.closest("#grid-6");
      const sevenBtn = e.target.closest("#grid-7");
      const eightBtn = e.target.closest("#grid-8");
      const nineBtn = e.target.closest("#grid-9");

      if (xBtn) {
        console.log("X clicked");
        chosenToken = "X";
        xBtn.classList.add("is-clicked");
        game.choose("x");
        textDisplay.textContent =
          "X turn. Start the game by choosing one of the grids";
        btnX.disabled = true;
        btnO.disabled = true;
      }

      if (oBtn) {
        console.log("O clicked");
        chosenToken = "O";
        oBtn.classList.add("is-clicked");
        game.choose("o");
        textDisplay.textContent = "X turn (computer)";
        game.startGame();
        handlerBoardPrint();
        textDisplay.textContent = "O turn";
        btnX.disabled = true;
        btnO.disabled = true;
      }

      if (oneBtn) {
        row = 0;
        col = 0;
        handlerBoardClick(oneBtn);
      }

      if (twoBtn) {
        row = 0;
        col = 1;
        handlerBoardClick(twoBtn);
      }

      if (threeBtn) {
        row = 0;
        col = 2;
        handlerBoardClick(threeBtn);
      }

      if (fourBtn) {
        row = 1;
        col = 0;
        handlerBoardClick(fourBtn);
      }

      if (fiveBtn) {
        row = 1;
        col = 1;
        handlerBoardClick(fiveBtn);
      }

      if (sixBtn) {
        row = 1;
        col = 2;
        handlerBoardClick(sixBtn);
      }

      if (sevenBtn) {
        row = 2;
        col = 0;
        handlerBoardClick(sevenBtn);
      }

      if (eightBtn) {
        row = 2;
        col = 1;
        handlerBoardClick(eightBtn);
      }

      if (nineBtn) {
        row = 2;
        col = 2;
        handlerBoardClick(nineBtn);
      }
    });
  };

  const handlerBoardPrint = () => {
    let displayBoard = game.board.displayBoard();
    console.table(displayBoard);
    let col = 1;

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        let grid = document.querySelector(`#grid-${col}`);
        const value = displayBoard[i][j];
        grid.textContent = value !== "0" ? value : "";
        grid.disabled = value !== "0";
        grid.classList.toggle("is-clicked", value !== "0");

        if (value !== "0") {
          grid.animate(
            [
              { opacity: 0, transform: "translateY(20px)" },
              { opacity: 1, transform: "translateY(0px)" },
            ],
            {
              duration: 800,
              easing: "ease-out",
              fill: "forwards",
            },
          );
        }

        col = col + 1;
      }
    }
  };

  const handlerBoardClick = (button) => {
    const boardBtns = document.querySelectorAll(".grid-button");

    if (chosenToken === null) {
      return;
    } else if (
      chosenToken !== null &&
      button.classList.contains("is-clicked")
    ) {
      return;
    } else {
      const previousText = button.textContent;
      game.playRound(row, col);
      handlerBoardPrint();

      if (button.textContent !== previousText && button.textContent !== "") {
        button.classList.add("is-clicked");
      }

      const currentBoard = game.board.displayBoard();
      const winner = game.getWinner(currentBoard);

      if (winner !== null) {
        boardBtns.forEach((button) => {
          button.disabled = true;
        });
        textDisplay.textContent = "Game over";
        endOfGameContents.style.visibility = "visible";
        winnerDisplay.textContent = winner === "X" ? "X win!" : "O win!";
        xBtn.textContent = `${players[0].mark} - ${players[0].score}`;
        oBtn.textContent = `${players[1].mark} - ${players[1].score}`;
      } else {
        textDisplay.textContent = `${game.getActivePlayer().mark} turn`;
      }
    }
  };

  const handlerRestart = (restartButton) => {
    const boardBtns = document.querySelectorAll(".grid-button");

    boardBtns.forEach((button) => {
      button.disabled = false;
      button.classList.remove("is-clicked");
    });

    game.board.resetBoard();
    handlerBoardPrint();

    players[0].type = "";
    players[1].type = "";
    game.reset();
    endOfGameContents.style.visibility = "hidden";
    winnerDisplay.textContent = "";
    chosenToken = null;
    btnX.disabled = false;
    btnO.disabled = false;
    xBtn.classList.remove("is-clicked");
    oBtn.classList.remove("is-clicked");
    textDisplay.textContent = "Choose X or O to start the game";

    if (restartButton && restartButton.classList.contains("restart-game")) {
      players[0].score = 0;
      players[1].score = 0;
      xBtn.textContent = `${players[0].mark} - ${players[0].score}`;
      oBtn.textContent = `${players[1].mark} - ${players[1].score}`;
    }
  };

  endOfGameContents.addEventListener("click", (e) => {
    const restartGame = e.target.closest(".restart-game");
    const restartSession = e.target.closest(".restart-session");

    if (restartGame) {
      handlerRestart(restartGame);
    }

    if (restartSession) {
      handlerRestart(restartSession);
    }
  });

  container.appendChild(scoreBoard);
  container.appendChild(textDisplay);
  container.appendChild(boardDisplay);
  container.appendChild(endOfGameContents);

  return { scoreBoard, textDisplay, boardDisplay, winnerDisplay, updateBoard };
}

const gameBoard = ScreenController();
gameBoard.updateBoard();
