const cells = [
    one, two, three,
    four, five, six,
    seven, eight, nine
];

const popup = document.getElementById('popup');
const xScoreEl = document.getElementById('xScore');
const oScoreEl = document.getElementById('oScore');

let state = true;
let gameOver = false;
let xWins = 0;
let oWins = 0;
let moves = 0;


const wins = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

function play(cell) {
    if (cell.dataset.value || gameOver) return;

    const value = state ? 'X' : 'O';
    cell.innerHTML = `<p class="letter">${value}</p>`;
    cell.dataset.value = value;
    moves++;

    if (checkWinner()) {
        endGame(value);
        return;
    }

    if (moves === 9) {
        endDraw();
        return;
    }

    state = !state;
}


function checkWinner() {
    return wins.some(([a, b, c]) =>
        cells[a].dataset.value &&
        cells[a].dataset.value === cells[b].dataset.value &&
        cells[a].dataset.value === cells[c].dataset.value
    );
}

function endGame(winner) {
    gameOver = true;

    popup.innerText = `${winner} WINS`;
    popup.classList.remove('hidden');

    if (winner === 'X') {
        xWins++;
        xScoreEl.innerText = `X Wins: ${xWins}`;
    } else {
        oWins++;
        oScoreEl.innerText = `O Wins: ${oWins}`;
    }

    setTimeout(resetGame, 2000);
}

function resetGame() {
    cells.forEach(cell => {
        cell.innerHTML = '';
        cell.dataset.value = '';
    });

    popup.classList.add('hidden');
    gameOver = false;
    state = true;
    moves = 0;
}


function endDraw() {
    gameOver = true;

    popup.innerText = "DRAW";
    popup.classList.remove('hidden');

    setTimeout(resetGame, 2000);
}


cells.forEach(cell =>
    cell.addEventListener('click', () => play(cell))
);
