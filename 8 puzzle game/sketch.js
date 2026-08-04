// ===================================================
// Pro 8 Puzzle Game with p5.js
// ===================================================

let board = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 0]
];

let emptyR = 2;
let emptyC = 2;

let moves = 0;
let isWon = false;
let audioCtx;

let topOffset = 70;
let tileSize;

// ===================================================
// ১. সেটআপ ফাংশন (Setup)
// ===================================================
function setup() {
  createCanvas(450, 520);
  tileSize = width / 3;
  shuffleBoard();
}

// ===================================================
// ২. মূল ড্র লুপ (Draw Function)
// ===================================================
function draw() {
  background(15, 23, 42);

  // HUD ডিজাইন
  drawHUD();

  // গ্রিড টাইলস আঁকা
  drawTiles();

  // বিজয়ী স্ক্রিন
  if (isWon) {
    drawWinOverlay();
  }
}

// ===================================================
// ৩. টাইলস ও ব্যাকগ্রাউন্ড ড্র করা
// ===================================================
function drawTiles() {
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      let val = board[r][c];
      let x = c * tileSize;
      let y = r * tileSize + topOffset;

      if (val !== 0) {
        // টাইলসের বর্ডার ও ফিল
        fill(30, 41, 59);
        stroke(56, 189, 248);
        strokeWeight(3);
        rect(x + 5, y + 5, tileSize - 10, tileSize - 10, 10);

        // টাইলসের সংখ্যা
        fill(255);
        noStroke();
        textAlign(CENTER, CENTER);
        textSize(36);
        textStyle(BOLD);
        text(val, x + tileSize / 2, y + tileSize / 2);
      } else {
        // ফাঁকা ঘর (Empty Spot)
        fill(15, 23, 42);
        stroke(51, 65, 85);
        strokeWeight(2);
        rect(x + 5, y + 5, tileSize - 10, tileSize - 10, 10);
      }
    }
  }
}

// ===================================================
// ৪. HUD & UI ডিসপ্লে
// ===================================================
function drawHUD() {
  fill(30, 41, 59);
  noStroke();
  rect(0, 0, width, topOffset);

  fill(255);
  textSize(18);
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  text("🧩 8 PUZZLE", 20, topOffset / 2);

  fill(56, 189, 248);
  textAlign(RIGHT, CENTER);
  text("MOVES: " + moves, width - 20, topOffset / 2);
}

function drawWinOverlay() {
  fill(15, 23, 42, 230);
  rect(0, topOffset, width, height - topOffset);

  textAlign(CENTER, CENTER);
  textSize(36);
  textStyle(BOLD);
  fill(34, 197, 94);
  text("PUZZLE SOLVED! 🎉", width / 2, height / 2 - 20);

  fill(255);
  textSize(18);
  textStyle(NORMAL);
  text("Total Moves: " + moves, width / 2, height / 2 + 20);

  fill(203, 213, 225);
  textSize(14);
  text("Click or Press Space to Restart", width / 2, height / 2 + 60);
}

// ===================================================
// ৫. ইনপুট ও চাল দেয়ার লজিক (Tile Movement)
// ===================================================
function mousePressed() {
  initAudio();

  if (isWon) {
    shuffleBoard();
    return;
  }

  if (mouseY > topOffset) {
    let c = floor(mouseX / tileSize);
    let r = floor((mouseY - topOffset) / tileSize);

    if (r >= 0 && r < 3 && c >= 0 && c < 3) {
      // চেক করা টাইলটি ফাঁকা ঘরের পাশাপাশি (Adjacent) আছে কিনা
      if (isAdjacent(r, c, emptyR, emptyC)) {
        swapTiles(r, c, emptyR, emptyC);
        emptyR = r;
        emptyC = c;
        moves++;
        playSlideSound();

        checkWinCondition();
      }
    }
  }
}

function keyPressed() {
  initAudio();
  if (isWon && (keyCode === 32 || keyCode === ENTER)) {
    shuffleBoard();
  }
  return false;
}

function isAdjacent(r1, c1, r2, c2) {
  return (abs(r1 - r2) + abs(c1 - c2)) === 1;
}

function swapTiles(r1, c1, r2, c2) {
  let temp = board[r1][c1];
  board[r1][c1] = board[r2][c2];
  board[r2][c2] = temp;
}

// ===================================================
// ৬. সাফলিং অ্যালগরিদম (Guaranteed Solvable Shuffle)
// ===================================================
function shuffleBoard() {
  board = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 0]
  ];
  emptyR = 2;
  emptyC = 2;
  moves = 0;
  isWon = false;

  // সলভড স্টেট থেকে ১৫০টি র‍্যান্ডম ভ্যালিড চাল দিয়ে শাফল করা
  // এতে পাজলটি সবসময় সমাধানযোগ্য (Solvable) থাকে
  for (let i = 0; i < 150; i++) {
    let neighbors = getValidNeighbors(emptyR, emptyC);
    let next = random(neighbors);
    swapTiles(emptyR, emptyC, next.r, next.c);
    emptyR = next.r;
    emptyC = next.c;
  }
  moves = 0;
}

function getValidNeighbors(r, c) {
  let neighbors = [];
  if (r > 0) neighbors.push({ r: r - 1, c: c });
  if (r < 2) neighbors.push({ r: r + 1, c: c });
  if (c > 0) neighbors.push({ r: r, c: c - 1 });
  if (c < 2) neighbors.push({ r: r, c: c + 1 });
  return neighbors;
}

// ===================================================
// ৭. বিজয়ী নির্ধারণ লজিক
// ===================================================
function checkWinCondition() {
  let expected = 1;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (r === 2 && c === 2) {
        if (board[r][c] !== 0) return;
      } else {
        if (board[r][c] !== expected) return;
        expected++;
      }
    }
  }
  isWon = true;
  playWinSound();
}

// ===================================================
// ৮. সাউন্ড ইফেক্টস (Web Audio API)
// ===================================================
function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playSlideSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(300, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(500, audioCtx.currentTime + 0.05);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.05);
}

function playWinSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.35);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.35);
}