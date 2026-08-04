// ===================================================
// Pro Tic-Tac-Toe Game (Player vs AI) with p5.js
// ===================================================

let board = [
  ['', '', ''],
  ['', '', ''],
  ['', '', '']
];

let player = 'X';
let ai = 'O';
let currentPlayer = 'X';

let xScore = 0;
let oScore = 0;
let tiesScore = 0;

let winner = null;
let winningLine = null; // বিজয়ী লাইনের স্থানাঙ্ক

let audioCtx;

// ===================================================
// ১. সেটআপ ফাংশন (Setup)
// ===================================================
function setup() {
  createCanvas(450, 520);
}

// ===================================================
// ২. মূল ড্র লুপ (Draw Function)
// ===================================================
function draw() {
  background(15, 23, 42);

  // ---- ২.১. HUD স্কোর ডিসপ্লে ----
  drawHUD();

  // ---- ২.২. গ্রিড লাইন আঁকা ----
  stroke(51, 65, 85);
  strokeWeight(6);

  let w = width / 3;
  let h = (height - 70) / 3;

  // ভার্টিক্যাল লাইন
  line(w, 80, w, height - 10);
  line(w * 2, 80, w * 2, height - 10);

  // হরাইজন্টাল লাইন
  line(10, 70 + h, width - 10, 70 + h);
  line(10, 70 + h * 2, width - 10, 70 + h * 2);

  // ---- ২.৩. চিহ্নের ঘরগুলো আঁকা (X and O) ----
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      let x = w * j + w / 2;
      let y = 70 + h * i + h / 2;
      let spot = board[i][j];

      if (spot === player) {
        // 'X' আঁকা (নীল রঙ)
        stroke(56, 189, 248);
        strokeWeight(10);
        let r = w * 0.25;
        line(x - r, y - r, x + r, y + r);
        line(x + r, y - r, x - r, y + r);
      } else if (spot === ai) {
        // 'O' আঁকা (লাল রঙ)
        stroke(244, 63, 94);
        strokeWeight(9);
        noFill();
        ellipse(x, y, w * 0.55);
      }
    }
  }

  // ---- ২.৪. বিজয়ী লাইন আঁকা ----
  if (winningLine) {
    stroke(234, 179, 8); // গোল্ডেন কালার বিজয়ী লাইন
    strokeWeight(10);
    let x1 = w * winningLine[0][1] + w / 2;
    let y1 = 70 + h * winningLine[0][0] + h / 2;
    let x2 = w * winningLine[2][1] + w / 2;
    let y2 = 70 + h * winningLine[2][0] + h / 2;
    line(x1, y1, x2, y2);
  }

  // ---- ২.৫. গেম ওভার ডিসপ্লে ----
  if (winner !== null) {
    drawGameOverOverlay();
  }
}

// ===================================================
// ৩. HUD & UI ডিসপ্লে
// ===================================================
function drawHUD() {
  fill(30, 41, 59);
  noStroke();
  rect(0, 0, width, 70);

  textAlign(CENTER, CENTER);
  textSize(14);
  textStyle(BOLD);

  // X স্কোর (প্লেয়ার)
  fill(56, 189, 248);
  text("PLAYER (X)\n" + xScore, width / 6, 35);

  // TIES স্কোর
  fill(148, 163, 184);
  text("DRAWS\n" + tiesScore, width / 2, 35);

  // O স্কোর (AI)
  fill(244, 63, 94);
  text("BOT (O)\n" + oScore, (width / 6) * 5, 35);
}

function drawGameOverOverlay() {
  fill(15, 23, 42, 220);
  rect(0, 70, width, height - 70);

  textAlign(CENTER, CENTER);
  textSize(32);
  textStyle(BOLD);

  if (winner === 'X') {
    fill(56, 189, 248);
    text("YOU WIN! 🎉", width / 2, height / 2);
  } else if (winner === 'O') {
    fill(244, 63, 94);
    text("BOT WINS! 🤖", width / 2, height / 2);
  } else if (winner === 'tie') {
    fill(234, 179, 8);
    text("IT'S A DRAW! 🤝", width / 2, height / 2);
  }

  fill(203, 213, 225);
  textSize(14);
  textStyle(NORMAL);
  text("Click anywhere or Press Space to Play Again", width / 2, height / 2 + 45);
}

// ===================================================
// ৪. ইনপুট ও চাল দেয়ার লজিক (Player & AI Move)
// ===================================================
function mousePressed() {
  initAudio();

  if (winner !== null) {
    resetGame();
    return;
  }

  if (currentPlayer === player) {
    let w = width / 3;
    let h = (height - 70) / 3;

    let j = floor(mouseX / w);
    let i = floor((mouseY - 70) / h);

    if (i >= 0 && i < 3 && j >= 0 && j < 3) {
      if (board[i][j] === '') {
        board[i][j] = player;
        playXSound();
        checkWinnerLogic();

        if (winner === null) {
          currentPlayer = ai;
          setTimeout(bestMoveAI, 300); // হালকা পজ দিয়ে AI এর চাল
        }
      }
    }
  }
}

function keyPressed() {
  initAudio();
  if (winner !== null && (keyCode === 32 || keyCode === ENTER)) {
    resetGame();
  }
  return false;
}

// ===================================================
// ৫. AI চাল দেয়ার লজিক (Smart Move Selection)
// ===================================================
function bestMoveAI() {
  let available = [];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[i][j] === '') {
        available.push({ i, j });
      }
    }
  }

  if (available.length > 0) {
    // ১. AI এর জিতার কোনো অপশন আছে কিনা চেক
    for (let spot of available) {
      board[spot.i][spot.j] = ai;
      if (checkWinCondition(ai)) {
        playOSound();
        checkWinnerLogic();
        currentPlayer = player;
        return;
      }
      board[spot.i][spot.j] = '';
    }

    // ২. প্লেয়ার জিতে যাচ্ছে কিনা সেটা ব্লক করা
    for (let spot of available) {
      board[spot.i][spot.j] = player;
      if (checkWinCondition(player)) {
        board[spot.i][spot.j] = ai;
        playOSound();
        checkWinnerLogic();
        currentPlayer = player;
        return;
      }
      board[spot.i][spot.j] = '';
    }

    // ৩. নাহলে র‍্যান্ডম খালি ঘরে বসানো
    let move = random(available);
    board[move.i][move.j] = ai;
    playOSound();
    checkWinnerLogic();
  }
  currentPlayer = player;
}

// ===================================================
// ৬. জয়ী নির্ধারণ алгоритм (Win & Tie Check)
// ===================================================
function checkWinCondition(p) {
  // রো চেক
  for (let i = 0; i < 3; i++) {
    if (board[i][0] === p && board[i][1] === p && board[i][2] === p) return [[i,0],[i,1],[i,2]];
  }
  // কলাম চেক
  for (let j = 0; j < 3; j++) {
    if (board[0][j] === p && board[1][j] === p && board[2][j] === p) return [[0,j],[1,j],[2,j]];
  }
  // ডায়াগোনাল চেক
  if (board[0][0] === p && board[1][1] === p && board[2][2] === p) return [[0,0],[1,1],[2,2]];
  if (board[0][2] === p && board[1][1] === p && board[2][0] === p) return [[0,2],[1,1],[2,0]];

  return null;
}

function checkWinnerLogic() {
  let winX = checkWinCondition(player);
  let winO = checkWinCondition(ai);

  if (winX) {
    winner = 'X';
    winningLine = winX;
    xScore++;
    playWinSound();
  } else if (winO) {
    winner = 'O';
    winningLine = winO;
    oScore++;
    playLoseSound();
  } else {
    // ড্র চেক
    let openSpots = 0;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (board[i][j] === '') openSpots++;
      }
    }
    if (openSpots === 0) {
      winner = 'tie';
      tiesScore++;
      playTieSound();
    }
  }
}

function resetGame() {
  board = [
    ['', '', ''],
    ['', '', ''],
    ['', '', '']
  ];
  winner = null;
  winningLine = null;
  currentPlayer = player;
}

// ===================================================
// ৭. সাউন্ড ইফেক্টস (Web Audio API)
// ===================================================
function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playXSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(500, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.06);
}

function playOSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(350, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.06);
}

function playWinSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.3);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.3);
}

function playLoseSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(250, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(90, audioCtx.currentTime + 0.3);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.3);
}

function playTieSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(300, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.15);
}