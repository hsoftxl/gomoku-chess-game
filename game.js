// 五子棋游戏主逻辑
class GomokuGame {
    constructor() {
        this.boardSize = 15;
        this.cellSize = 40;
        this.boardPadding = 30;
        this.canvas = document.getElementById('game-board');
        this.ctx = this.canvas.getContext('2d');
        this.board = this.createEmptyBoard();
        this.currentPlayer = 'black'; // 'black' 或 'white'
        this.gameOver = false;
        this.winner = null;
        this.moves = [];
        this.moveHistory = [];
        this.turnCount = 0;
        this.gameStartTime = null;
        this.gameTimer = null;
        this.elapsedTime = 0;
        this.soundEnabled = true;
        this.hintEnabled = false;
        
        this.init();
    }

    // 创建空棋盘
    createEmptyBoard() {
        const board = [];
        for (let i = 0; i < this.boardSize; i++) {
            board[i] = [];
            for (let j = 0; j < this.boardSize; j++) {
                board[i][j] = null;
            }
        }
        return board;
    }

    // 初始化游戏
    init() {
        this.setupCanvas();
        this.setupEventListeners();
        this.updateGameInfo();
        this.startGameTimer();
        this.drawBoard();
        
        // 播放开始音效
        this.playSound('start');
    }

    // 设置画布
    setupCanvas() {
        const totalSize = this.boardSize * this.cellSize + this.boardPadding * 2;
        this.canvas.width = totalSize;
        this.canvas.height = totalSize;
    }

    // 设置事件监听器
    setupEventListeners() {
        // 棋盘点击事件
        this.canvas.addEventListener('click', (e) => this.handleCanvasClick(e));
        
        // 控制按钮事件
        document.getElementById('new-game-btn').addEventListener('click', () => this.newGame());
        document.getElementById('undo-btn').addEventListener('click', () => this.undoMove());
        document.getElementById('hint-btn').addEventListener('click', () => this.toggleHint());
        document.getElementById('sound-toggle').addEventListener('click', () => this.toggleSound());
        document.getElementById('restart-btn').addEventListener('click', () => this.newGame());
        
        // 键盘快捷键
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    }

    // 处理画布点击
    handleCanvasClick(e) {
        if (this.gameOver) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const col = Math.round((x - this.boardPadding) / this.cellSize);
        const row = Math.round((y - this.boardPadding) / this.cellSize);
        
        if (this.isValidMove(row, col)) {
            this.makeMove(row, col);
        }
    }

    // 处理键盘按键
    handleKeyPress(e) {
        switch(e.key) {
            case 'r':
            case 'R':
                if (e.ctrlKey) this.newGame();
                break;
            case 'z':
            case 'Z':
                if (e.ctrlKey) this.undoMove();
                break;
            case 'h':
            case 'H':
                this.toggleHint();
                break;
            case 'm':
            case 'M':
                this.toggleSound();
                break;
            case 'Escape':
                this.hideWinnerMessage();
                break;
        }
    }

    // 检查移动是否有效
    isValidMove(row, col) {
        return row >= 0 && row < this.boardSize && 
               col >= 0 && col < this.boardSize && 
               this.board[row][col] === null;
    }

    // 执行移动
    makeMove(row, col) {
        this.board[row][col] = this.currentPlayer;
        this.moves.push({row, col, player: this.currentPlayer});
        this.moveHistory.push({row, col, player: this.currentPlayer});
        
        // 播放落子音效
        this.playSound('place');
        
        // 更新回合数
        this.turnCount++;
        
        // 检查是否获胜
        if (this.checkWin(row, col)) {
            this.gameOver = true;
            this.winner = this.currentPlayer;
            this.showWinnerMessage();
            this.playSound('win');
        } else if (this.moves.length === this.boardSize * this.boardSize) {
            // 平局
            this.gameOver = true;
            this.winner = 'draw';
            this.showWinnerMessage();
            this.playSound('draw');
        } else {
            // 切换玩家
            this.currentPlayer = this.currentPlayer === 'black' ? 'white' : 'black';
        }
        
        this.drawBoard();
        this.updateGameInfo();
        this.updateMoveHistory();
        
        // 如果是白棋回合且游戏未结束，可以添加简单的AI
        if (!this.gameOver && this.currentPlayer === 'white') {
            setTimeout(() => this.makeAIMove(), 500);
        }
    }

    // 简单的AI移动（随机）
    makeAIMove() {
        if (this.gameOver) return;
        
        // 尝试找到获胜位置
        let move = this.findWinningMove('white');
        if (!move) {
            // 尝试阻止黑棋获胜
            move = this.findWinningMove('black');
        }
        
        if (!move) {
            // 随机移动
            const emptyCells = [];
            for (let i = 0; i < this.boardSize; i++) {
                for (let j = 0; j < this.boardSize; j++) {
                    if (this.board[i][j] === null) {
                        emptyCells.push({row: i, col: j});
                    }
                }
            }
            
            if (emptyCells.length > 0) {
                // 优先选择中心区域
                const centerCells = emptyCells.filter(cell => {
                    const distFromCenter = Math.abs(cell.row - 7) + Math.abs(cell.col - 7);
                    return distFromCenter < 5;
                });
                
                if (centerCells.length > 0) {
                    move = centerCells[Math.floor(Math.random() * centerCells.length)];
                } else {
                    move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
                }
            }
        }
        
        if (move) {
            this.makeMove(move.row, move.col);
        }
    }

    // 寻找获胜移动
    findWinningMove(player) {
        for (let i = 0; i < this.boardSize; i++) {
            for (let j = 0; j < this.boardSize; j++) {
                if (this.board[i][j] === null) {
                    // 模拟放置棋子
                    this.board[i][j] = player;
                    
                    // 检查是否获胜
                    let win = false;
                    const directions = [
                        [0, 1], [1, 0], [1, 1], [1, -1]
                    ];
                    
                    for (const [dx, dy] of directions) {
                        let count = 1;
                        
                        // 正向检查
                        for (let k = 1; k < 5; k++) {
                            const newRow = i + dx * k;
                            const newCol = j + dy * k;
                            if (newRow >= 0 && newRow < this.boardSize && 
                                newCol >= 0 && newCol < this.boardSize && 
                                this.board[newRow][newCol] === player) {
                                count++;
                            } else {
                                break;
                            }
                        }
                        
                        // 反向检查
                        for (let k = 1; k < 5; k++) {
                            const newRow = i - dx * k;
                            const newCol = j - dy * k;
                            if (newRow >= 0 && newRow < this.boardSize && 
                                newCol >= 0 && newCol < this.boardSize && 
                                this.board[newRow][newCol] === player) {
                                count++;
                            } else {
                                break;
                            }
                        }
                        
                        if (count >= 5) {
                            win = true;
                            break;
                        }
                    }
                    
                    // 撤销模拟
                    this.board[i][j] = null;
                    
                    if (win) {
                        return {row: i, col: j};
                    }
                }
            }
        }
        return null;
    }

    // 检查是否获胜
    checkWin(row, col) {
        const player = this.board[row][col];
        const directions = [
            [0, 1],  // 水平
            [1, 0],  // 垂直
            [1, 1],  // 对角线（右下）
            [1, -1]  // 对角线（左下）
        ];
        
        for (const [dx, dy] of directions) {
            let count = 1;
            
            // 正向检查
            for (let i = 1; i < 5; i++) {
                const newRow = row + dx * i;
                const newCol = col + dy * i;
                if (newRow >= 0 && newRow < this.boardSize && 
                    newCol >= 0 && newCol < this.boardSize && 
                    this.board[newRow][newCol] === player) {
                    count++;
                } else {
                    break;
                }
            }
            
            // 反向检查
            for (let i = 1; i < 5; i++) {
                const newRow = row - dx * i;
                const newCol = col - dy * i;
                if (newRow >= 0 && newRow < this.boardSize && 
                    newCol >= 0 && newCol < this.boardSize && 
                    this.board[newRow][newCol] === player) {
                    count++;
                } else {
                    break;
                }
            }
            
            if (count >= 5) {
                return true;
            }
        }
        
        return false;
    }

    // 悔棋
    undoMove() {
        if (this.moves.length === 0 || this.gameOver) return;
        
        const lastMove = this.moves.pop();
        if (lastMove) {
            this.board[lastMove.row][lastMove.col] = null;
            this.currentPlayer = lastMove.player;
            this.turnCount--;
            this.gameOver = false;
            this.winner = null;
            
            this.playSound('undo');
            this.drawBoard();
            this.updateGameInfo();
            this.hideWinnerMessage();
        }
    }

    // 切换提示
    toggleHint() {
        this.hintEnabled = !this.hintEnabled;
        const hintBtn = document.getElementById('hint-btn');
        hintBtn.innerHTML = this.hintEnabled ? 
            '<i class="fas fa-lightbulb"></i> 提示: 开' : 
            '<i class="fas fa-lightbulb"></i> 提示: 关';
        
        this.playSound('click');
        this.drawBoard();
    }

    // 切换音效
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const soundBtn = document.getElementById('sound-toggle');
        soundBtn.innerHTML = this.soundEnabled ? 
            '<i class="fas fa-volume-up"></i> 音效: 开' : 
            '<i class="fas fa-volume-mute"></i> 音效: 关';
        
        // 播放测试音效
        if (this.soundEnabled) {
            this.playSound('click');
        }
    }

    // 播放音效
    playSound(type) {
        if (!this.soundEnabled) return;
        
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            let frequency = 440;
            let duration = 0.1;
            
            switch(type) {
                case 'place':
                    frequency = this.currentPlayer === 'black' ? 220 : 330;
                    duration = 0.05;
                    break;
                case 'win':
                    frequency = 523.25; // C5
                    duration = 0.3;
                    break;
                case 'draw':
                    frequency = 392; // G4
                    duration = 0.2;
                    break;
                case 'undo':
                    frequency = 174.61; // F3
                    duration = 0.1;
                    break;
                case 'click':
                    frequency = 261.63; // C4
                    duration = 0.05;
                    break;
                case 'start':
                    frequency = 659.25; // E5
                    duration = 0.2;
                    break;
            }
            
            oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
            
            oscillator.start();
            oscillator.stop(audioContext.currentTime + duration);
        } catch (e) {
            console.log('音效播放失败:', e);
        }
    }

    // 新游戏
    newGame() {
        this.board = this.createEmptyBoard();
        this.currentPlayer = 'black';
        this.gameOver = false;
        this.winner = null;
        this.moves = [];
        this.moveHistory = [];
        this.turnCount = 0;
        this.elapsedTime = 0;
        this.gameStartTime = Date.now();
        
        this.playSound('start');
        this.drawBoard();
        this.updateGameInfo();
        this.updateMoveHistory();
        this.hideWinnerMessage();
        this.startGameTimer();
    }

    // 开始游戏计时器
    startGameTimer() {
        if (this.gameTimer) {
            clearInterval(this.gameTimer);
        }
        
        this.gameStartTime = Date.now();
        this.gameTimer = setInterval(() => {
            if (!this.gameOver) {
                this.elapsedTime = Date.now() - this.gameStartTime;
                this.updateGameTime();
            }
        }, 1000);
    }

    // 更新游戏时间显示
    updateGameTime() {
        const totalSeconds = Math.floor(this.elapsedTime / 1000);
        const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
        const seconds = (totalSeconds % 60).toString().padStart(2, '0');
        document.getElementById('game-time').textContent = `${minutes}:${seconds}`;
    }

    // 更新游戏信息
    updateGameInfo() {
        // 更新玩家状态
        document.getElementById('player-black').classList.toggle('active', this.currentPlayer === 'black');
        document.getElementById('player-white').classList.toggle('active', this.currentPlayer === 'white');
        
        document.querySelector('#player-black .player-status').textContent = 
            this.currentPlayer === 'black' ? '当前回合' : '等待中';
        document.querySelector('#player-white .player-status').textContent = 
            this.currentPlayer === 'white' ? '当前回合' : '等待中';
        
        // 更新回合数
        document.getElementById('turn-count').textContent = this.turnCount;
        
        // 更新游戏状态
        let statusText = '进行中';
        if (this.gameOver) {
            if (this.winner === 'draw') {
                statusText = '平局';
            } else {
                statusText = this.winner === 'black' ? '黑棋获胜' : '白棋获胜';
            }
        }
        document.getElementById('game-status').textContent = statusText;
    }

    // 更新移动历史
    updateMoveHistory() {
        const historyList = document.getElementById('move-history');
        
        if (this.moveHistory.length === 0) {
            historyList.innerHTML = '<div class="empty-history">暂无落子记录</div>';
            return;
        }
        
        let html = '';
        this.moveHistory.forEach((move, index) => {
            const playerName = move.player === 'black' ? '黑棋' : '白棋';
            const coords = `(${move.row + 1}, ${move.col + 1})`;
            const playerClass = move.player === 'black' ? 'black' : 'white';
            
            html += `
                <div class="history-item ${playerClass} fade-in">
                    <div class="move-number">${index + 1}</div>
                    <div class="move-player">${playerName}</div>
                    <div class="move-coords">${coords}</div>
                </div>
            `;
        });
        
        historyList.innerHTML = html;
        
        // 滚动到底部
        historyList.scrollTop = historyList.scrollHeight;
    }

    // 显示获胜消息
    showWinnerMessage() {
        const overlay = document.getElementById('board-overlay');
        const winnerText = document.getElementById('winner-text');
        
        if (this.winner === 'draw') {
            winnerText.textContent = '平局！';
        } else {
            const winnerName = this.winner === 'black' ? '黑棋' : '白棋';
            winnerText.textContent = `${winnerName}获胜！`;
        }
        
        overlay.classList.add('show');
        
        if (this.gameTimer) {
            clearInterval(this.gameTimer);
        }
    }

    // 隐藏获胜消息
    hideWinnerMessage() {
        const overlay = document.getElementById('board-overlay');
        overlay.classList.remove('show');
    }

    // 绘制棋盘
    drawBoard() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.drawGrid();
        this.drawStones();
        
        if (this.hintEnabled && !this.gameOver) {
            this.drawHints();
        }
        
        if (this.gameOver && this.winner !== 'draw') {
            this.drawWinningLine();
        }
    }

    // 绘制网格
    drawGrid() {
        this.ctx.strokeStyle = '#5d4037';
        this.ctx.lineWidth = 2;
        
        // 绘制网格线
        for (let i = 0; i < this.boardSize; i++) {
            // 水平线
            this.ctx.beginPath();
            this.ctx.moveTo(this.boardPadding, this.boardPadding + i * this.cellSize);
            this.ctx.lineTo(this.canvas.width - this.boardPadding, this.boardPadding + i * this.cellSize);
            this.ctx.stroke();
            
            // 垂直线
            this.ctx.beginPath();
            this.ctx.moveTo(this.boardPadding + i * this.cellSize, this.boardPadding);
            this.ctx.lineTo(this.boardPadding + i * this.cellSize, this.canvas.height - this.boardPadding);
            this.ctx.stroke();
        }
        
        // 绘制棋盘边界
        this.ctx.strokeStyle = '#3e2723';
        this.ctx.lineWidth = 3;
        this.ctx.strokeRect(
            this.boardPadding - 1, 
            this.boardPadding - 1, 
            this.cellSize * (this.boardSize - 1) + 2, 
            this.cellSize * (this.boardSize - 1) + 2
        );
        
        // 绘制棋盘上的点（天元和星位）
        this.ctx.fillStyle = '#3e2723';
        const starPoints = [3, 7, 11]; // 15x15棋盘的星位点
        
        for (const i of starPoints) {
            for (const j of starPoints) {
                this.ctx.beginPath();
                this.ctx.arc(
                    this.boardPadding + i * this.cellSize,
                    this.boardPadding + j * this.cellSize,
                    5, 0, Math.PI * 2
                );
                this.ctx.fill();
            }
        }
    }

    // 绘制棋子
    drawStones() {
        for (let i = 0; i < this.boardSize; i++) {
            for (let j = 0; j < this.boardSize; j++) {
                if (this.board[i][j]) {
                    this.drawStone(i, j, this.board[i][j]);
                }
            }
        }
    }

    // 绘制单个棋子
    drawStone(row, col, player) {
        const x = this.boardPadding + col * this.cellSize;
        const y = this.boardPadding + row * this.cellSize;
        const radius = this.cellSize * 0.4;
        
        // 创建渐变效果
        const gradient = this.ctx.createRadialGradient(
            x - radius/3, y - radius/3, radius * 0.1,
            x, y, radius
        );
        
        if (player === 'black') {
            gradient.addColorStop(0, '#666666');
            gradient.addColorStop(0.7, '#222831');
            gradient.addColorStop(1, '#000000');
        } else {
            gradient.addColorStop(0, '#ffffff');
            gradient.addColorStop(0.7, '#eeeeee');
            gradient.addColorStop(1, '#cccccc');
        }
        
        this.ctx.fillStyle = gradient;
        
        // 绘制棋子
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fill();
        
        // 添加高光效果
        this.ctx.fillStyle = player === 'black' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.8)';
        this.ctx.beginPath();
        this.ctx.arc(x - radius/3, y - radius/3, radius/3, 0, Math.PI * 2);
        this.ctx.fill();
        
        // 添加边框
        this.ctx.strokeStyle = player === 'black' ? '#111111' : '#888888';
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
    }

    // 绘制提示
    drawHints() {
        if (this.gameOver) return;
        
        this.ctx.fillStyle = 'rgba(0, 173, 181, 0.3)';
        
        // 在当前玩家可能的位置上显示提示
        for (let i = 0; i < this.boardSize; i++) {
            for (let j = 0; j < this.boardSize; j++) {
                if (this.board[i][j] === null) {
                    // 检查周围是否有棋子
                    let hasNeighbor = false;
                    for (let di = -2; di <= 2; di++) {
                        for (let dj = -2; dj <= 2; dj++) {
                            const ni = i + di;
                            const nj = j + dj;
                            if (ni >= 0 && ni < this.boardSize && nj >= 0 && nj < this.boardSize) {
                                if (this.board[ni][nj] !== null) {
                                    hasNeighbor = true;
                                    break;
                                }
                            }
                        }
                        if (hasNeighbor) break;
                    }
                    
                    if (hasNeighbor) {
                        const x = this.boardPadding + j * this.cellSize;
                        const y = this.boardPadding + i * this.cellSize;
                        const radius = this.cellSize * 0.15;
                        
                        this.ctx.beginPath();
                        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
                        this.ctx.fill();
                    }
                }
            }
        }
    }

    // 绘制获胜连线
    drawWinningLine() {
        if (!this.gameOver || this.winner === 'draw') return;
        
        // 找到获胜的连线
        const lastMove = this.moves[this.moves.length - 1];
        if (!lastMove) return;
        
        const directions = [
            [0, 1], [1, 0], [1, 1], [1, -1]
        ];
        
        for (const [dx, dy] of directions) {
            let count = 1;
            let startRow = lastMove.row;
            let startCol = lastMove.col;
            let endRow = lastMove.row;
            let endCol = lastMove.col;
            
            // 正向检查
            for (let i = 1; i < 5; i++) {
                const newRow = lastMove.row + dx * i;
                const newCol = lastMove.col + dy * i;
                if (newRow >= 0 && newRow < this.boardSize && 
                    newCol >= 0 && newCol < this.boardSize && 
                    this.board[newRow][newCol] === this.winner) {
                    count++;
                    endRow = newRow;
                    endCol = newCol;
                } else {
                    break;
                }
            }
            
            // 反向检查
            for (let i = 1; i < 5; i++) {
                const newRow = lastMove.row - dx * i;
                const newCol = lastMove.col - dy * i;
                if (newRow >= 0 && newRow < this.boardSize && 
                    newCol >= 0 && newCol < this.boardSize && 
                    this.board[newRow][newCol] === this.winner) {
                    count++;
                    startRow = newRow;
                    startCol = newCol;
                } else {
                    break;
                }
            }
            
            if (count >= 5) {
                // 绘制获胜连线
                const startX = this.boardPadding + startCol * this.cellSize;
                const startY = this.boardPadding + startRow * this.cellSize;
                const endX = this.boardPadding + endCol * this.cellSize;
                const endY = this.boardPadding + endRow * this.cellSize;
                
                this.ctx.strokeStyle = this.winner === 'black' ? '#ff9800' : '#f44336';
                this.ctx.lineWidth = 4;
                this.ctx.lineCap = 'round';
                
                this.ctx.beginPath();
                this.ctx.moveTo(startX, startY);
                this.ctx.lineTo(endX, endY);
                this.ctx.stroke();
                
                // 添加发光效果
                this.ctx.strokeStyle = this.winner === 'black' ? 'rgba(255, 152, 0, 0.3)' : 'rgba(244, 67, 54, 0.3)';
                this.ctx.lineWidth = 8;
                this.ctx.stroke();
                
                break;
            }
        }
    }
}

// 页面加载完成后初始化游戏
window.addEventListener('DOMContentLoaded', () => {
    // 添加加载动画
    document.body.classList.add('fade-in');
    
    // 初始化游戏
    const game = new GomokuGame();
    
    // 将游戏实例暴露给全局，方便调试
    window.gomokuGame = game;
    
    // 添加一些初始动画
    setTimeout(() => {
        document.querySelectorAll('.player').forEach(player => {
            player.classList.add('pulse');
        });
        
        setTimeout(() => {
            document.querySelectorAll('.player').forEach(player => {
                player.classList.remove('pulse');
            });
        }, 1000);
    }, 500);
    
    console.log('五子棋游戏已加载！使用说明：');
    console.log('- 点击棋盘交叉点放置棋子');
    console.log('- 黑棋先行，白棋后行');
    console.log('- 先在横、竖、斜方向连成五子者获胜');
    console.log('- 快捷键：Ctrl+R = 新游戏, Ctrl+Z = 悔棋, H = 提示, M = 音效开关');
});