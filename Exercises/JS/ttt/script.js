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
        console.log(board);
        return board;
    }

    function placeMark( x, y, sign ){
        if (board[x][y] !== null) return false;
        board[x][y] = sign;
        return true;
    }

    return {getBoard, placeMark};
};

function createPlayer( n, s){
    const name = n;
    const sign = s;

    function getName(){
        return name;
    }

    function getSign(){
        return sign;
    }

    return { getName, getSign };
}

const gameEngine = (() =>{
    let board = gameBoard();
    board.placeMark(1, 1, CROSS);

    function resetBoard(){
        board = gameBoard();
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
                if (b[i][j] == null){
                    block.classList.add("null");
                } else {
                    block.textContent= b[i][j];
                }
                grid.appendChild(block);
            }
        }
    }

    return { resetBoard, checkStatus, draw };
})();

gameEngine.draw();

