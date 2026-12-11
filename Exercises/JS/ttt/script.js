const CROSS = "X"
const KNOT = "O";
function gameBoard(){
    const board = [];

    // pouplating the board with dummy numbers.
    for ( let i = 0; i < 3; i++){

        const row = [];
        for ( let j = 0; j < 3; j++){
            row.push(null);
        }
        board.push(row); }

    function getBoard(){
        return board;
    }

    function placeMark( x, y, sign ){
        console.log(board, x , y);
        if (board[x][y] !== null) return false;
        board[x][y] = sign;
        return true;
    }

    return {getBoard, placeMark};
};


const gameEngine = (() =>{
    let board = gameBoard();
    const info = document.querySelector(".info");
    let player1 = null;
    let player2 = null;
    let gameOver = false;
    let numberOfTurns = 9;

    function resetGame(){
        board = gameBoard();
        player1 = null;
        player2 = null;
        gameOver = false;
        numberOfTurns = 9;
    }

    // checks if a player has won game
    function checkStatus( sign ){
        const b= board.getBoard();

        const lines = [
            [[0,0],[0,1],[0,2]], [[1,0],[1,1],[1,2]], [[2,0],[2,1],[2,2]],  // rows
            [[0,0],[1,0],[2,0]], [[0,1],[1,1],[2,1]], [[0,2],[1,2],[2,2]],  // columns
            [[0,0],[1,1],[2,2]], [[0,2],[1,1],[2,0]],                       // diagonals
        ];

        return lines.some(line => line.every(([r, c]) => b[r][c] === sign));

    }

    function draw(){
        const b = board.getBoard();
        const grid = document.querySelector(".board");
        grid.replaceChildren();

        for ( let i = 0; i < 3; i ++){
            for ( let j = 0; j < 3; j ++){

                const block = document.createElement("div");
                block.classList.add("block");
                block.dataset.row = i;
                block.dataset.column = j;
                if (b[i][j] == null){
                    block.classList.add("null");
                } else {
                    block.textContent= b[i][j];
                }
                grid.appendChild(block);
            }
        }
    }


    function playTurn( x, y ){
        if ( numberOfTurns % 2 ){
            board.placeMark(x, y, CROSS);
        } else{
            board.placeMark(x, y, KNOT);
        }

        numberOfTurns--;

    }
    function handleTurn( e ){
        if (gameOver) return;
        const block = e.target.closest(".block");
        if ( !block ) return;
        playTurn( Number(block.dataset.row), Number(block.dataset.column));;
        draw();


        if( checkStatus(CROSS)){
            if(player1){
                info.textContent = "${player1} Wins!";
            } else{
                info.textContent = "player1 Wins!";
            }
            gameOver = true;
        }
        if ( checkStatus(KNOT)){
            if(player2){
                info.textContent = "${player2} Wins!";
            } else{
                info.textContent = "player2 Wins!";
            }
            gameOver = true;
        }

        if ( numberOfTurns < 0 ){
            info.textContent = "TIE!!!";
            gameOver = true;
        }
    }

    function startGame( n1, n2){

        resetGame();
        player1 = n1;
        player2 = n2;
        draw();

        // get grid
        const grid = document.querySelector(".board");
        grid.removeEventListener("click", handleTurn);

        grid.addEventListener("click", handleTurn);

    }
    return { startGame };
})();


// getting from data and starting / resetting game
const form = document.getElementById("name-form");
form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const formData = new FormData(form);
    gameEngine.startGame(formData.get("player1"), formData.get("player2"));
});

