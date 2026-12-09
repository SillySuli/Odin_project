function gameBoard(){
    const board = [];

    // pouplating the board with dummy numbers.
    for ( let i = 0; i < 3; i++){

        const row = [];
        for ( let j = 0; j < 3; j++){
            row.push(null);
        }
        board.push(row);
    }

    function getBoard(){
        console.log(board);
        return board;
    }

    function placeX( x , y ){
        if (board[x][y] != null){
            return false;
        }
        board[x][y] = "X";
        return true;
    }

    function placeO( x , y ){
        if (board[x][y] != null){
            return false;
        }
        board[x][y] = "O";
        return true;
    }

    return {getBoard, placeX, placeO};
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

    // checks if a player has won game
    function checkStatus( sign ){
        const boardState = board.getBoard();

        // checking rows
        for ( let i = 0; i < 3; i++){
            if( sign == boardState[i][0] &&
                sign ==  boardState[i][1] &&
                sign== boardState[i][2]){
                console.log("winner");
                return true
            }
        }

        // checking column
        for ( let i = 0; i < 3; i++){
            if( sign == boardState[0][i] &&
                sign ==  boardState[1][i] &&
                sign== boardState[2][i]){
                console.log("winner");
                return true
            }
        }

        // Checking Diagonals
        if( sign == boardState[0][0] &&
            sign ==  boardState[1][1] &&
            sign== boardState[2][2]){
            console.log("winner");
            return true
        }

        if( sign == boardState[0][2] &&
            sign ==  boardState[1][1] &&
            sign== boardState[2][0]){
            console.log("winner");
            return true
        }

        return false;

    }

    return { checkStatus};
})();

gameEngine.checkStatus("X");
