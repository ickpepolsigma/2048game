class SoundManager {
    constructor() {
        this.audioContext = null;
        this.enabled = true;
    }

    init() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            this.enabled = false;
        }
    }

    playClick() {
        if (!this.enabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(400, this.audioContext.currentTime + 0.05);

        gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.05);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.05);
    }

    playMerge() {
        if (!this.enabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(200, this.audioContext.currentTime + 0.1);

        gainNode.gain.setValueAtTime(0.15, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }

    playSpawn() {
        if (!this.enabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.setValueAtTime(600, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(800, this.audioContext.currentTime + 0.05);

        gainNode.gain.setValueAtTime(0.08, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.05);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.05);
    }
}

class Game2048 {
    constructor() {
        const urlParams = new URLSearchParams(window.location.search);
        const requestedSize = parseInt(urlParams.get('size')) || 4;
        // Enforce valid grid sizes (2-9)
        this.size = Math.max(2, Math.min(9, requestedSize));
        this.grid = [];
        this.score = 0;
        this.bestScore = parseInt(localStorage.getItem(`bestScore-${this.size}`)) || 0;
        this.won = false;
        this.over = false;
        this.tileContainer = document.getElementById('tile-container');
        this.gridBackground = document.getElementById('grid-background');
        this.gameContainer = document.getElementById('game-container');
        this.scoreElement = document.getElementById('score');
        this.bestScoreElement = document.getElementById('best-score');
        this.sizeIndicator = document.getElementById('size-indicator');
        this.messageContainer = document.getElementById('game-message');
        this.messageText = this.messageContainer.querySelector('p');
        this.tiles = {};
        this.tileIdCounter = 0;
        this.soundManager = new SoundManager();
        this.gap = this.calculateGap();
        this.isAnimating = false;

        this.gameContainer.setAttribute('data-size', this.size);
        this.adjustContainerSize();

        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.gap = this.calculateGap();
                this.adjustContainerSize();
                this.gridBackground.style.gap = this.gap + 'px';
                this.tileContainer.style.gap = this.gap + 'px';
                this.updateAllTilePositions();
            }, 100);
        });

        this.init();
    }

    calculateGap() {
        return window.innerWidth <= 520 ? 10 : 15;
    }

    adjustContainerSize() {
        const gap = this.gap;
        const padding = window.innerWidth <= 520 ? 20 : 30; // 10px*2 or 15px*2
        const maxSize = window.innerWidth <= 520 ? window.innerWidth - 20 : 500;

        // Calculate optimal size for whole pixel cells
        // cells = (size - padding - (n-1)*gap) / gridSize should be whole number
        const n = this.size;
        const totalGap = (n - 1) * gap;
        const available = maxSize - padding - totalGap;
        const cellSize = Math.floor(available / n);
        const newSize = cellSize * n + totalGap + padding;

        this.gameContainer.style.width = newSize + 'px';
        this.gameContainer.style.height = newSize + 'px';
    }

    init() {
        this.bestScoreElement.textContent = this.bestScore;
        this.sizeIndicator.textContent = `${this.size}×${this.size}`;
        this.generateGridBackground();
        this.setupInput();
        this.newGame();

        document.addEventListener('keydown', () => this.soundManager.init(), { once: true });
        document.addEventListener('touchstart', () => this.soundManager.init(), { once: true });
    }

    generateGridBackground() {
        this.gridBackground.innerHTML = '';
        for (let i = 0; i < this.size * this.size; i++) {
            const cell = document.createElement('div');
            cell.className = 'grid-cell';
            this.gridBackground.appendChild(cell);
        }
        this.gridBackground.style.gridTemplateColumns = `repeat(${this.size}, 1fr)`;
        this.gridBackground.style.gridTemplateRows = `repeat(${this.size}, 1fr)`;
        this.tileContainer.style.gridTemplateColumns = `repeat(${this.size}, 1fr)`;
        this.tileContainer.style.gridTemplateRows = `repeat(${this.size}, 1fr)`;
        this.gridBackground.style.gap = this.gap + 'px';
        this.tileContainer.style.gap = this.gap + 'px';
    }

    getCellSize() {
        const rect = this.tileContainer.getBoundingClientRect();
        const cellSize = (rect.width - (this.size - 1) * this.gap) / this.size;
        return { cellSize, width: rect.width, height: rect.height };
    }

    updateAllTilePositions() {
        Object.keys(this.tiles).forEach(id => {
            const tile = this.tiles[id];
            this.updateTilePosition(id, tile.x, tile.y);
        });
    }

    newGame() {
        this.grid = Array(this.size).fill(null).map(() => Array(this.size).fill(null));
        this.score = 0;
        this.won = false;
        this.over = false;
        this.tiles = {};
        this.tileIdCounter = 0;
        this.tileContainer.innerHTML = '';
        this.messageContainer.classList.remove('visible');
        this.isAnimating = false;
        clearTimeout(this.animTimeout);

        // Clean up any orphaned particles
        document.querySelectorAll('.particle').forEach(p => p.remove());

        this.updateScore();

        this.addRandomTile();
        this.addRandomTile();
    }

    setupInput() {
        document.addEventListener('keydown', (e) => {
            if (this.over && !this.won) return;
            if (this.isAnimating) return;
            if (e.repeat) return; // Ignore key repeat (holding down keys)

            let moved = false;
            switch (e.key) {
                case 'ArrowUp':
                    e.preventDefault();
                    moved = this.move(0, -1);
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    moved = this.move(1, 0);
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    moved = this.move(0, 1);
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    moved = this.move(-1, 0);
                    break;
            }

            if (moved) {
                this.isAnimating = true;
            }
        });

        // Touch and mouse swipe support
        let startX = 0;
        let startY = 0;
        let isMouseDown = false;

        const handleStart = (x, y) => {
            startX = x;
            startY = y;
        };

        const handleEnd = (x, y) => {
            if (this.over && !this.won) return;
            if (this.isAnimating) return;
            if (!startX && !startY) return;

            let dx = x - startX;
            let dy = y - startY;

            // Responsive swipe threshold: smaller for mobile
            const minSwipe = window.innerWidth <= 520 ? 20 : 30;
            if (Math.abs(dx) < minSwipe && Math.abs(dy) < minSwipe) return;

            let moved = false;
            if (Math.abs(dx) > Math.abs(dy)) {
                moved = dx > 0 ? this.move(1, 0) : this.move(-1, 0);
            } else {
                moved = dy > 0 ? this.move(0, 1) : this.move(0, -1);
            }

            if (moved) {
                this.isAnimating = true;
            }

            startX = 0;
            startY = 0;
            isMouseDown = false;
        };

        // Touch events for mobile
        document.addEventListener('touchstart', (e) => {
            if (e.touches.length > 1) return;
            handleStart(e.touches[0].clientX, e.touches[0].clientY);
        }, { passive: true });

        document.addEventListener('touchend', (e) => {
            handleEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
        }, { passive: true });

        // Mouse events for desktop swipe
        document.addEventListener('mousedown', (e) => {
            isMouseDown = true;
            handleStart(e.clientX, e.clientY);
        });

        document.addEventListener('mousemove', (e) => {
            if (!isMouseDown) return;
            e.preventDefault();
        });

        document.addEventListener('mouseup', (e) => {
            if (!isMouseDown) return;
            handleEnd(e.clientX, e.clientY);
        });

        document.addEventListener('mouseleave', () => {
            isMouseDown = false;
            startX = 0;
            startY = 0;
        });
    }

    addRandomTile() {
        let emptyCells = [];
        for (let y = 0; y < this.size; y++) {
            for (let x = 0; x < this.size; x++) {
                if (!this.grid[y][x]) {
                    emptyCells.push({ x, y });
                }
            }
        }

        if (emptyCells.length > 0) {
            let cell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            let value = Math.random() < 0.9 ? 2 : 4;
            this.grid[cell.y][cell.x] = {
                value: value,
                id: this.tileIdCounter++,
                isNew: true
            };
            this.createTile(cell.x, cell.y, value, this.grid[cell.y][cell.x].id, true);
            this.soundManager.playSpawn();

            if (!this.movesAvailable()) {
                this.over = true;
                setTimeout(() => {
                    this.showMessage(`Game Over!\nScore: ${this.score}`, false);
                }, 300);
            }
        }
    }

    createTile(x, y, value, id, isNew = false) {
        let tile = document.createElement('div');
        tile.className = `tile tile-${value}`;
        if (value > 2048) tile.className = 'tile tile-super';
        if (isNew) tile.classList.add('tile-new');
        tile.textContent = value;
        tile.setAttribute('data-size', this.size);
        tile.style.gridColumn = x + 1;
        tile.style.gridRow = y + 1;

        this.tileContainer.appendChild(tile);
        this.tiles[id] = { element: tile, x, y, value };
    }

    updateTilePosition(id, x, y) {
        let tile = this.tiles[id];
        if (tile) {
            // FLIP animation: First, Last, Invert, Play
            const firstRect = tile.element.getBoundingClientRect();

            tile.x = x;
            tile.y = y;
            tile.element.style.gridColumn = x + 1;
            tile.element.style.gridRow = y + 1;

            const lastRect = tile.element.getBoundingClientRect();

            const deltaX = firstRect.left - lastRect.left;
            const deltaY = firstRect.top - lastRect.top;

            if (deltaX !== 0 || deltaY !== 0) {
                const duration = 0.15 + (this.size - 4) * 0.02;
                tile.element.style.transition = 'none';
                tile.element.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
                tile.element.style.zIndex = '100';
                tile.element.style.filter = 'blur(2px)';

                requestAnimationFrame(() => {
                    tile.element.style.transition = `transform ${duration}s cubic-bezier(0.3, 0, 0.7, 1), filter ${duration}s ease-in-out`;
                    tile.element.style.transform = '';
                    tile.element.style.filter = 'none';

                    setTimeout(() => {
                        tile.element.style.zIndex = '10';
                    }, duration * 1000);
                });
            }
        }
    }

    removeTile(id) {
        let tile = this.tiles[id];
        if (tile) {
            tile.element.remove();
            delete this.tiles[id];
        }
    }

    updateTileValue(id, value) {
        let tile = this.tiles[id];
        if (tile) {
            tile.value = value;
            tile.element.textContent = value;
            tile.element.className = `tile tile-${value} tile-merged`;
            if (value > 2048) tile.element.className = 'tile tile-super tile-merged';
        }
    }

    createExplosion(x, y, value) {
        const particleCount = 12;
        const containerRect = this.tileContainer.getBoundingClientRect();
        const cellSize = this.getCellSize().cellSize;

        const tempTile = document.createElement('div');
        tempTile.style.gridColumn = x + 1;
        tempTile.style.gridRow = y + 1;
        tempTile.style.visibility = 'hidden';
        this.tileContainer.appendChild(tempTile);
        const tileRect = tempTile.getBoundingClientRect();
        tempTile.remove();

        const centerX = tileRect.left - containerRect.left + tileRect.width / 2;
        const centerY = tileRect.top - containerRect.top + tileRect.height / 2;
        const velocityScale = Math.max(0.5, cellSize / 100);

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';

            const angle = (i / particleCount) * Math.PI * 2;
            const velocity = (30 + Math.random() * 40) * velocityScale;
            const endX = centerX + Math.cos(angle) * velocity;
            const endY = centerY + Math.sin(angle) * velocity;

            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';
            particle.style.width = Math.max(4, cellSize / 20) + 'px';
            particle.style.height = Math.max(4, cellSize / 20) + 'px';

            const color = this.getTileColor(value);
            particle.style.background = color;

            this.tileContainer.appendChild(particle);

            setTimeout(() => {
                particle.style.transition = 'all 0.3s ease-out';
                particle.style.left = endX + 'px';
                particle.style.top = endY + 'px';
                particle.style.opacity = '0';
                particle.style.transform = 'scale(0)';
            }, 10);

            setTimeout(() => particle.remove(), 350);
        }
    }

    getTileColor(value) {
        const colors = {
            2: '#eee4da',
            4: '#ede0c8',
            8: '#f2b179',
            16: '#f59563',
            32: '#f67c5f',
            64: '#f65e3b',
            128: '#edcf72',
            256: '#edcc61',
            512: '#edc850',
            1024: '#edc53f',
            2048: '#edc22e'
        };
        return colors[value] || '#3c3a32';
    }

    move(dx, dy) {
        let moved = false;
        let traversals = this.buildTraversals(dx, dy);
        let mergedIds = new Set();
        let animationCount = 0;

        traversals.x.forEach(x => {
            traversals.y.forEach(y => {
                let cell = { x, y };
                let tile = this.grid[y][x];

                if (tile) {
                    let positions = this.findFarthestPosition(cell, { x: dx, y: dy });
                    let next = positions.next;

                    if (next && this.grid[next.y][next.x] &&
                        this.grid[next.y][next.x].value === tile.value &&
                        !mergedIds.has(this.grid[next.y][next.x].id)) {

                        let mergedValue = tile.value * 2;
                        let mergedId = this.grid[next.y][next.x].id;

                        this.grid[next.y][next.x].value = mergedValue;
                        this.grid[y][x] = null;

                        // Set target tile to higher z-index than moving tile to prevent switching
                        this.tiles[mergedId].element.style.zIndex = '150';
                        this.updateTilePosition(tile.id, next.x, next.y);
                        this.updateTileValue(mergedId, mergedValue);
                        this.createExplosion(next.x, next.y, tile.value);

                        setTimeout(() => this.removeTile(tile.id), 100);

                        mergedIds.add(mergedId);
                        this.score += mergedValue;
                        this.soundManager.playMerge();
                        animationCount++;

                        if (mergedValue === 2048 && !this.won) {
                            this.won = true;
                            setTimeout(() => this.showMessage('You Win!', true), 300);
                        }

                        moved = true;
                    } else if (positions.farthest.x !== x || positions.farthest.y !== y) {
                        this.grid[positions.farthest.y][positions.farthest.x] = tile;
                        this.grid[y][x] = null;

                        this.updateTilePosition(tile.id, positions.farthest.x, positions.farthest.y);
                        this.soundManager.playClick();
                        animationCount++;

                        moved = true;
                    }
                }
            });
        });

        if (moved) {
            this.updateScore();
            const baseDuration = 150 + (this.size - 4) * 30;
            const extraPerTile = 20 + (this.size - 4) * 5;
            const totalDuration = baseDuration + animationCount * extraPerTile;

            // Failsafe: ensure isAnimating resets even if something goes wrong
            clearTimeout(this.animTimeout);
            this.animTimeout = setTimeout(() => {
                this.addRandomTile();
                this.isAnimating = false;
                Object.values(this.tiles).forEach(tile => {
                    tile.element.style.zIndex = '10';
                });
            }, totalDuration);
        }

        return moved;
    }

    buildTraversals(dx, dy) {
        let traversals = { x: [], y: [] };

        for (let pos = 0; pos < this.size; pos++) {
            traversals.x.push(pos);
            traversals.y.push(pos);
        }

        if (dx === 1) traversals.x.reverse();
        if (dy === 1) traversals.y.reverse();

        return traversals;
    }

    findFarthestPosition(cell, vector) {
        let previous;

        do {
            previous = cell;
            cell = { x: previous.x + vector.x, y: previous.y + vector.y };
        } while (this.withinBounds(cell) && !this.grid[cell.y][cell.x]);

        return {
            farthest: previous,
            next: this.withinBounds(cell) ? cell : null
        };
    }

    withinBounds(position) {
        return position.x >= 0 && position.x < this.size &&
            position.y >= 0 && position.y < this.size;
    }

    movesAvailable() {
        for (let y = 0; y < this.size; y++) {
            for (let x = 0; x < this.size; x++) {
                if (!this.grid[y][x]) return true;
                if (x < this.size - 1 && this.grid[y][x].value === this.grid[y][x + 1]?.value) return true;
                if (y < this.size - 1 && this.grid[y][x].value === this.grid[y + 1]?.[x]?.value) return true;
            }
        }
        return false;
    }

    updateScore() {
        this.scoreElement.textContent = this.score;
        if (this.score > this.bestScore) {
            this.bestScore = this.score;
            this.bestScoreElement.textContent = this.bestScore;
            localStorage.setItem(`bestScore-${this.size}`, this.bestScore);
        }
    }

    exportScores() {
        const scores = {};
        for (let i = 2; i <= 9; i++) {
            const score = localStorage.getItem(`bestScore-${i}`);
            if (score) scores[i] = parseInt(score);
        }
        const data = JSON.stringify(scores, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `2048-scores-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    importScores(input) {
        const file = input.files[0];
        if (!file) return;

        // Validate file size (max 1MB)
        if (file.size > 1024 * 1024) {
            alert('File too large. Maximum size is 1MB.');
            input.value = '';
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const scores = JSON.parse(e.target.result);

                // Validate data structure
                if (typeof scores !== 'object' || scores === null || Array.isArray(scores)) {
                    throw new Error('Invalid format');
                }

                let importedCount = 0;

                // Validate and sanitize each entry
                for (const [size, score] of Object.entries(scores)) {
                    // Only accept valid grid sizes (2-9)
                    const gridSize = parseInt(size);
                    if (isNaN(gridSize) || gridSize < 2 || gridSize > 9) {
                        console.warn(`Skipping invalid grid size: ${size}`);
                        continue;
                    }

                    // Validate score is a non-negative integer within reasonable bounds
                    const scoreValue = parseInt(score);
                    if (isNaN(scoreValue) || scoreValue < 0 || scoreValue > 999999999) {
                        console.warn(`Skipping invalid score: ${score}`);
                        continue;
                    }

                    localStorage.setItem(`bestScore-${gridSize}`, scoreValue);
                    importedCount++;
                }

                this.bestScore = parseInt(localStorage.getItem(`bestScore-${this.size}`)) || 0;
                this.bestScoreElement.textContent = this.bestScore;
                alert(`Scores imported successfully! (${importedCount} entries)`);
            } catch (err) {
                alert('Failed to import scores. Invalid file format.');
            }
        };
        reader.readAsText(file);
        input.value = '';
    }

    showMessage(text, isWin) {
        this.messageText.textContent = text;
        this.messageText.style.color = isWin ? '#edc22e' : '#776e65';
        this.messageContainer.classList.add('visible');
    }
}

window.game = new Game2048();
