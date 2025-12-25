/**
 * Words with Friends - Game Logic
 * Main game engine
 */

// Game State
let gameState = {
    board: Array(15).fill(null).map(() => Array(15).fill(null)),
    tileBag: [],
    players: [
        { name: 'Spieler 1', score: 0, rack: [] },
        { name: 'Spieler 2', score: 0, rack: [] }
    ],
    currentPlayer: 0,
    placedTiles: [],
    firstMove: true
};

let draggedTile = null;

// ===== Initialization =====

function initGame() {
    initTileBag();
    createBoard();
    fillRacks();
    updateUI();
    updateActivePlayer();
    setupEventListeners();
}

function initTileBag() {
    gameState.tileBag = [];
    for (let letter in LETTER_POOL) {
        for (let i = 0; i < LETTER_POOL[letter].count; i++) {
            gameState.tileBag.push(letter);
        }
    }
    shuffleArray(gameState.tileBag);
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// ===== Board Creation =====

function createBoard() {
    const board = document.getElementById('board');
    board.innerHTML = '';

    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.row = row;
            cell.dataset.col = col;

            const bonusType = getBonusType(row, col);
            if (bonusType) {
                cell.classList.add(bonusType.toLowerCase());
                if (row === 7 && col === 7) {
                    cell.classList.add('center-star');
                    cell.innerHTML = '★';
                } else {
                    cell.innerHTML = bonusType;
                }
            }

            cell.addEventListener('dragover', handleDragOver);
            cell.addEventListener('drop', handleDrop);
            cell.addEventListener('dragleave', handleDragLeave);

            board.appendChild(cell);
        }
    }
}

function getBonusType(row, col) {
    for (let type in BONUS_FIELDS) {
        if (BONUS_FIELDS[type].some(([r, c]) => r === row && c === col)) {
            return type;
        }
    }
    return null;
}

// ===== Rack Management =====

function fillRacks() {
    for (let player of gameState.players) {
        while (player.rack.length < RACK_SIZE && gameState.tileBag.length > 0) {
            player.rack.push(gameState.tileBag.pop());
        }
    }
    updateRackDisplay();
}

function updateRackDisplay() {
    for (let i = 0; i < 2; i++) {
        const rack = document.getElementById(`rack${i + 1}`);
        rack.innerHTML = '';

        for (let j = 0; j < RACK_SIZE; j++) {
            const slot = document.createElement('div');
            slot.className = 'rack-slot';
            slot.dataset.player = i;
            slot.dataset.index = j;

            if (j < gameState.players[i].rack.length && gameState.players[i].rack[j] !== null) {
                const letter = gameState.players[i].rack[j];
                const tile = createTile(letter, i, j);
                slot.appendChild(tile);
            }

            rack.appendChild(slot);
        }
    }
}

function createTile(letter, player, rackIndex) {
    const tile = document.createElement('div');
    tile.className = 'tile';
    tile.draggable = player === gameState.currentPlayer;
    tile.dataset.letter = letter;
    tile.dataset.player = player;
    tile.dataset.rackIndex = rackIndex;

    const points = LETTER_POOL[letter].points;
    tile.innerHTML = `${letter === '_' ? '?' : letter}<span class="points">${points}</span>`;

    if (player === gameState.currentPlayer) {
        tile.addEventListener('dragstart', handleDragStart);
        tile.addEventListener('dragend', handleDragEnd);
    }

    return tile;
}

// ===== Drag & Drop =====

function handleDragStart(e) {
    draggedTile = e.target;
    e.target.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

function handleDragEnd(e) {
    e.target.classList.remove('dragging');
}

function handleDragOver(e) {
    e.preventDefault();
    const cell = e.currentTarget;
    if (!cell.querySelector('.tile') && !cell.classList.contains('occupied')) {
        cell.classList.add('drop-target');
    }
}

function handleDragLeave(e) {
    e.currentTarget.classList.remove('drop-target');
}

function handleDrop(e) {
    e.preventDefault();
    const cell = e.currentTarget;
    cell.classList.remove('drop-target');

    if (!draggedTile || cell.querySelector('.tile') || cell.classList.contains('occupied')) {
        return;
    }

    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);
    const letter = draggedTile.dataset.letter;
    const rackIndex = parseInt(draggedTile.dataset.rackIndex);

    const newTile = createBoardTile(letter);
    cell.appendChild(newTile);
    cell.classList.add('occupied');

    gameState.players[gameState.currentPlayer].rack[rackIndex] = null;
    gameState.placedTiles.push({ row, col, letter, rackIndex });

    updateRackDisplay();
    updatePlacedWord();
    document.getElementById('submitBtn').disabled = gameState.placedTiles.length === 0;
}

function createBoardTile(letter) {
    const tile = document.createElement('div');
    tile.className = 'tile';
    tile.dataset.letter = letter;
    const points = LETTER_POOL[letter].points;
    tile.innerHTML = `${letter === '_' ? '?' : letter}<span class="points">${points}</span>`;
    tile.style.cursor = 'pointer';
    tile.addEventListener('click', recallSingleTile);
    return tile;
}

function recallSingleTile(e) {
    const tile = e.currentTarget;
    const cell = tile.parentElement;
    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);

    const idx = gameState.placedTiles.findIndex(t => t.row === row && t.col === col);
    if (idx !== -1) {
        const { letter, rackIndex } = gameState.placedTiles[idx];
        gameState.players[gameState.currentPlayer].rack[rackIndex] = letter;
        gameState.placedTiles.splice(idx, 1);

        cell.removeChild(tile);
        cell.classList.remove('occupied');

        updateRackDisplay();
        updatePlacedWord();
        document.getElementById('submitBtn').disabled = gameState.placedTiles.length === 0;
    }
}

// ===== Word Formation =====

function updatePlacedWord() {
    if (gameState.placedTiles.length === 0) {
        document.getElementById('englishWord').textContent = '-';
        document.getElementById('germanTranslation').textContent = 'Lege Buchstaben ab';
        return;
    }

    const word = getFormedWord();
    document.getElementById('englishWord').textContent = word;
    requestTranslation(word, 400);
}

function getFormedWord() {
    if (gameState.placedTiles.length === 0) return '';

    const isHorizontal = gameState.placedTiles.every(t => t.row === gameState.placedTiles[0].row);
    const isVertical = gameState.placedTiles.every(t => t.col === gameState.placedTiles[0].col);

    if (!isHorizontal && !isVertical) return '';

    const sorted = [...gameState.placedTiles].sort((a, b) =>
        isHorizontal ? a.col - b.col : a.row - b.row
    );

    let word = '';
    if (isHorizontal) {
        const row = sorted[0].row;
        let startCol = sorted[0].col;
        let endCol = sorted[sorted.length - 1].col;

        while (startCol > 0 && gameState.board[row][startCol - 1]) startCol--;
        while (endCol < BOARD_SIZE - 1 && gameState.board[row][endCol + 1]) endCol++;

        for (let col = startCol; col <= endCol; col++) {
            const placed = sorted.find(t => t.col === col);
            if (placed) {
                word += placed.letter === '_' ? '?' : placed.letter;
            } else if (gameState.board[row][col]) {
                word += gameState.board[row][col];
            }
        }
    } else {
        const col = sorted[0].col;
        let startRow = sorted[0].row;
        let endRow = sorted[sorted.length - 1].row;

        while (startRow > 0 && gameState.board[startRow - 1][col]) startRow--;
        while (endRow < BOARD_SIZE - 1 && gameState.board[endRow + 1][col]) endRow++;

        for (let row = startRow; row <= endRow; row++) {
            const placed = sorted.find(t => t.row === row);
            if (placed) {
                word += placed.letter === '_' ? '?' : placed.letter;
            } else if (gameState.board[row][col]) {
                word += gameState.board[row][col];
            }
        }
    }

    return word;
}

// ===== Scoring =====

function calculateScore() {
    if (gameState.placedTiles.length === 0) return 0;

    let score = 0;
    let wordMultiplier = 1;

    for (let tile of gameState.placedTiles) {
        let letterScore = LETTER_POOL[tile.letter].points;
        const bonusType = getBonusType(tile.row, tile.col);

        if (bonusType === 'DL') letterScore *= 2;
        if (bonusType === 'TL') letterScore *= 3;
        if (bonusType === 'DW') wordMultiplier *= 2;
        if (bonusType === 'TW') wordMultiplier *= 3;

        score += letterScore;
    }

    score *= wordMultiplier;

    // Bonus for using all 7 tiles
    if (gameState.placedTiles.length === 7) {
        score += 35;
    }

    return score;
}

// ===== Game Actions =====

function submitWord() {
    const word = getFormedWord();

    if (!word || word.length < 2) {
        showMessage('Wort muss mindestens 2 Buchstaben haben', 'error');
        return;
    }

    const isHorizontal = gameState.placedTiles.every(t => t.row === gameState.placedTiles[0].row);
    const isVertical = gameState.placedTiles.every(t => t.col === gameState.placedTiles[0].col);

    if (!isHorizontal && !isVertical) {
        showMessage('Buchstaben müssen in einer Reihe liegen', 'error');
        return;
    }

    if (!gameState.firstMove) {
        let connected = false;
        for (let tile of gameState.placedTiles) {
            const { row, col } = tile;
            if ((row > 0 && gameState.board[row - 1][col]) ||
                (row < BOARD_SIZE - 1 && gameState.board[row + 1][col]) ||
                (col > 0 && gameState.board[row][col - 1]) ||
                (col < BOARD_SIZE - 1 && gameState.board[row][col + 1])) {
                connected = true;
                break;
            }
        }
        if (!connected) {
            showMessage('Wort muss an vorhandene Buchstaben anschließen', 'error');
            return;
        }
    } else {
        if (!gameState.placedTiles.some(t => t.row === 7 && t.col === 7)) {
            showMessage('Erstes Wort muss den Stern benutzen', 'error');
            return;
        }
    }

    if (!validateWord(word)) {
        showMessage(`"${word}" ist kein gültiges englisches Wort`, 'error');
        return;
    }

    const score = calculateScore();
    gameState.players[gameState.currentPlayer].score += score;

    for (let tile of gameState.placedTiles) {
        gameState.board[tile.row][tile.col] = tile.letter;
    }

    gameState.placedTiles = [];
    gameState.firstMove = false;

    gameState.players[gameState.currentPlayer].rack =
        gameState.players[gameState.currentPlayer].rack.filter(t => t !== null);

    fillRacks();
    showMessage(`"${word}" = ${score} Punkte!`, 'success');
    nextTurn();
}

function recallTiles() {
    for (let tile of gameState.placedTiles) {
        const cell = document.querySelector(`[data-row="${tile.row}"][data-col="${tile.col}"]`);
        const tileEl = cell.querySelector('.tile');
        if (tileEl) {
            cell.removeChild(tileEl);
            cell.classList.remove('occupied');
        }
        gameState.players[gameState.currentPlayer].rack[tile.rackIndex] = tile.letter;
    }

    gameState.placedTiles = [];
    updateRackDisplay();
    updatePlacedWord();
    document.getElementById('submitBtn').disabled = true;
}

function shuffleRack() {
    shuffleArray(gameState.players[gameState.currentPlayer].rack);
    updateRackDisplay();
}

function passTurn() {
    if (gameState.placedTiles.length > 0) {
        recallTiles();
    }
    showMessage('Zug übersprungen', 'info');
    nextTurn();
}

function nextTurn() {
    gameState.currentPlayer = 1 - gameState.currentPlayer;
    updateUI();
    updateActivePlayer();
}

// ===== UI Updates =====

function updateUI() {
    document.getElementById('score1').textContent = gameState.players[0].score;
    document.getElementById('score2').textContent = gameState.players[1].score;
    document.getElementById('tilesLeft').textContent = gameState.tileBag.length;
}

function updateActivePlayer() {
    const p1 = document.getElementById('player1Section');
    const p2 = document.getElementById('player2Section');

    if (gameState.currentPlayer === 0) {
        p1.classList.add('active-player');
        p2.classList.remove('active-player');
    } else {
        p1.classList.remove('active-player');
        p2.classList.add('active-player');
    }

    updateRackDisplay();
}

function showMessage(text, type) {
    const area = document.getElementById('messageArea');
    area.innerHTML = `<div class="message ${type}">${text}</div>`;
    setTimeout(() => { area.innerHTML = ''; }, 4000);
}

// ===== Event Listeners =====

function setupEventListeners() {
    document.getElementById('submitBtn').addEventListener('click', submitWord);
    document.getElementById('recallBtn').addEventListener('click', recallTiles);
    document.getElementById('shuffleBtn').addEventListener('click', shuffleRack);
    document.getElementById('passBtn').addEventListener('click', passTurn);
}

// Start the game when DOM is ready
document.addEventListener('DOMContentLoaded', initGame);
