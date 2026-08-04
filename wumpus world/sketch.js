// ===================================================
// Pro Wumpus World Game with p5.js
// ===================================================

const GRID_SIZE = 4;
let cellSize = 95;
let topOffset = 80;
let leftOffset = 35;

let grid = [];
let revealed = [];

let playerR = 3;
let playerC = 0;
let playerDir = 'RIGHT'; // UP, DOWN, LEFT, RIGHT

let hasGold = false;
let hasArrow = true;
let isWumpusAlive = true;

let isGameOver = false;
let isWon = false;
let statusMessage = "Explore the cave safely!";

let audioCtx;

// ===================================================
// ১. সেটআপ ফাংশন (Setup)
// ===================================================
function setup() {
  createCanvas(450, 500);
  resetGame();
}

function resetGame() {
  playerR = 3;
  playerC = 0;
  playerDir = 'RIGHT';
  hasGold = false;
  hasArrow = true;
  isWumpusAlive = true;
  isGameOver = false;
  isWon = false;
  statusMessage = "Explore the cave safely!";

  // ৪x৪ গ্রিড তৈরি
  grid = [];
  revealed = [];

  for (let r = 0; r < GRID_SIZE; r++) {
    grid[r] = [];
    revealed[r] = [];
    for (let c = 0; c < GRID_SIZE; c++) {
      grid[r][c] = {
        wumpus: false,
        pit: false,
        gold: false,
        stench: false,
        breeze: false,
        glitter: false
      };
      revealed[r][c] = false;
    }
  }

  // স্টার্ট পয়েন্ট (৩, ০) সবসময় নিরাপদ রাখা
  revealed[3][0] = true;

  // ওয়াম্পাস ও গোল্ড বসানো (নিরাপদ জায়গা বাদ দিয়ে)
  placeEntity('wumpus');
  placeEntity('gold');

  // পিট (Pit) বা গর্ত তৈরি করা (২০% সম্ভাবনায়)
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if ((r === 3 && c === 0) || (r === 3 && c === 1) || (r === 2 && c === 0)) continue;
      if (random(1) < 0.18 && !grid[r][c].wumpus && !grid[r][c].gold) {
        grid[r][c].pit = true;
      }
    }
  }

  // সেন্সরি পারসেপ্ট হিসাব করা (Stench, Breeze, Glitter)
  calculatePercepts();
}

function placeEntity(type) {
  let placed = false;
  while (!placed) {
    let r = floor(random(GRID_SIZE));
    let c = floor(random(GRID_SIZE));
    if ((r === 3 && c === 0) || (r === 3 && c === 1) || (r === 2 && c === 0)) continue;

    if (!grid[r][c].wumpus && !grid[r][c].gold) {
      grid[r][c][type] = true;
      placed = true;
    }
  }
}

function calculatePercepts() {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c].gold) {
        grid[r][c].glitter = true;
      }

      let neighbors = getNeighbors(r, c);
      for (let n of neighbors) {
        if (grid[n.r][n.c].wumpus) grid[r][c].stench = true;
        if (grid[n.r][n.c].pit) grid[r][c].breeze = true;
      }
    }
  }
}

function getNeighbors(r, c) {
  let list = [];
  if (r > 0) list.push({ r: r - 1, c: c });
  if (r < GRID_SIZE - 1) list.push({ r: r + 1, c: c });
  if (c > 0) list.push({ r: r, c: c - 1 });
  if (c < GRID_SIZE - 1) list.push({ r: r, c: c + 1 });
  return list;
}

// ===================================================
// ২. মূল ড্র লুপ (Draw Function)
// ===================================================
function draw() {
  background(15, 23, 42);

  // HUD স্কোর ও পারসেপ্ট ডিসপ্লে
  drawHUD();

  // গ্রিড আঁকা
  drawGrid();

  // গেম ওভার / বিজয় স্ক্রিন
  if (isGameOver || isWon) {
    drawEndOverlay();
  }
}

// ===================================================
// ৩. গ্রিড ও অবজেক্ট রেন্ডারিং
// ===================================================
function drawGrid() {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      let x = leftOffset + c * cellSize;
      let y = topOffset + r * cellSize;

      if (revealed[r][c]) {
        // রিভিল হওয়া ঘর
        fill(30, 41, 59);
        stroke(51, 65, 85);
        strokeWeight(2);
        rect(x, y, cellSize, cellSize, 8);

        // বিষয়বস্তু আঁকা
        let cell = grid[r][c];

        if (cell.wumpus && isWumpusAlive) {
          fill(239, 68, 68);
          textAlign(CENTER, CENTER);
          textSize(32);
          text("👾", x + cellSize / 2, y + cellSize / 2);
        } else if (cell.pit) {
          fill(15, 23, 42);
          stroke(0);
          ellipse(x + cellSize / 2, y + cellSize / 2, cellSize * 0.65);
        }

        if (cell.gold && !hasGold) {
          fill(234, 179, 8);
          textAlign(CENTER, CENTER);
          textSize(28);
          text("✨🪙", x + cellSize / 2, y + cellSize / 2);
        }

        // সেন্সরি ইন্ডিকেটর (Stench & Breeze)
        let perceptText = "";
        if (cell.stench && isWumpusAlive) perceptText += "🤢 ";
        if (cell.breeze) perceptText += "🌬️ ";
        if (cell.glitter && !hasGold) perceptText += "✨ ";

        if (perceptText !== "") {
          fill(255);
          noStroke();
          textSize(13);
          textAlign(CENTER, BOTTOM);
          text(perceptText, x + cellSize / 2, y + cellSize - 6);
        }
      } else {
        // না দেখা বা অন্ধকার ঘর (Fog of War)
        fill(15, 23, 42);
        stroke(30, 41, 59);
        strokeWeight(2);
        rect(x, y, cellSize, cellSize, 8);

        fill(71, 85, 105);
        noStroke();
        textAlign(CENTER, CENTER);
        textSize(16);
        text("❓", x + cellSize / 2, y + cellSize / 2);
      }
    }
  }

  // প্লেয়ার (Hero) আঁকা
  let px = leftOffset + playerC * cellSize + cellSize / 2;
  let py = topOffset + playerR * cellSize + cellSize / 2;

  push();
  translate(px, py);
  fill(56, 189, 248);
  noStroke();
  ellipse(0, 0, cellSize * 0.45);

  // প্লেয়ারের চোখ / দিক
  fill(255);
  let eyeOffset = 6;
  if (playerDir === 'RIGHT') ellipse(eyeOffset, 0, 6);
  else if (playerDir === 'LEFT') ellipse(-eyeOffset, 0, 6);
  else if (playerDir === 'UP') ellipse(0, -eyeOffset, 6);
  else if (playerDir === 'DOWN') ellipse(0, eyeOffset, 6);
  pop();
}

// ===================================================
// ৪. HUD & UI ডিসপ্লে
// ===================================================
function drawHUD() {
  fill(30, 41, 59);
  noStroke();
  rect(0, 0, width, topOffset);

  fill(255);
  textSize(15);
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  text("🏹 ARROW: " + (hasArrow ? "1" : "0"), 20, 25);

  fill(234, 179, 8);
  textAlign(RIGHT, CENTER);
  text("🏆 GOLD: " + (hasGold ? "HELD" : "NONE"), width - 20, 25);

  // বর্তমান ঘরের পারসেপ্ট তথ্য
  let curCell = grid[playerR][playerC];
  let pInfo = "Sensors: ";
  if (curCell.stench && isWumpusAlive) pInfo += "[Stench 🤢] ";
  if (curCell.breeze) pInfo += "[Breeze 🌬️] ";
  if (curCell.glitter && !hasGold) pInfo += "[Glitter ✨] ";
  if (!curCell.stench && !curCell.breeze && (!curCell.glitter || hasGold)) pInfo += "Safe & Quiet 🌿";

  fill(148, 163, 184);
  textSize(12);
  textStyle(NORMAL);
  textAlign(CENTER, CENTER);
  text(pInfo, width / 2, 55);
}

function drawEndOverlay() {
  fill(15, 23, 42, 230);
  rect(0, topOffset, width, height - topOffset);

  textAlign(CENTER, CENTER);
  textSize(32);
  textStyle(BOLD);

  if (isWon) {
    fill(34, 197, 94);
    text("VICTORY! 🎉", width / 2, height / 2 - 20);
  } else {
    fill(239, 68, 68);
    text("YOU DIED! 💥", width / 2, height / 2 - 20);
  }

  fill(255);
  textSize(15);
  textStyle(NORMAL);
  text(statusMessage, width / 2, height / 2 + 20);

  fill(203, 213, 225);
  textSize(13);
  text("Click or Press Space to Restart", width / 2, height / 2 + 65);
}

// ===================================================
// ৫. ইনপুট ও চাল দেয়ার লজিক (Controls & Actions)
// ===================================================
function keyPressed() {
  initAudio();

  if ((isGameOver || isWon) && (keyCode === 32 || keyCode === ENTER)) {
    resetGame();
    return false;
  }

  if (!isGameOver && !isWon) {
    if (keyCode === UP_ARROW || key === 'w') {
      movePlayer(-1, 0, 'UP');
    } else if (keyCode === DOWN_ARROW || key === 's') {
      movePlayer(1, 0, 'DOWN');
    } else if (keyCode === LEFT_ARROW || key === 'a') {
      movePlayer(0, -1, 'LEFT');
    } else if (keyCode === RIGHT_ARROW || key === 'd') {
      movePlayer(0, 1, 'RIGHT');
    } else if (key === 'f' || key === 'F') {
      shootArrow();
    } else if (key === 'g' || key === 'G' || keyCode === 32) {
      grabGold();
    }
  }
  return false;
}

function mousePressed() {
  initAudio();
  if (isGameOver || isWon) {
    resetGame();
  }
}

function movePlayer(dr, dc, dir) {
  playerDir = dir;
  let newR = playerR + dr;
  let newC = playerC + dc;

  if (newR >= 0 && newR < GRID_SIZE && newC >= 0 && newC < GRID_SIZE) {
    playerR = newR;
    playerC = newC;
    revealed[playerR][playerC] = true;
    playStepSound();

    let cell = grid[playerR][playerC];

    // বিপদ চেক করা
    if (cell.wumpus && isWumpusAlive) {
      isGameOver = true;
      statusMessage = "Eaten by the terrifying Wumpus!";
      playDeathSound();
    } else if (cell.pit) {
      isGameOver = true;
      statusMessage = "Fell into a deep dark Pit!";
      playDeathSound();
    } else if (playerR === 3 && playerC === 0 && hasGold) {
      isWon = true;
      statusMessage = "Escaped the cave with the Gold!";
      playWinSound();
    }
  }
}

function grabGold() {
  if (grid[playerR][playerC].gold && !hasGold) {
    hasGold = true;
    playGoldSound();
  }
}

function shootArrow() {
  if (!hasArrow) return;
  hasArrow = false;
  playArrowSound();

  let targetR = playerR;
  let targetC = playerC;

  if (playerDir === 'UP') targetR--;
  else if (playerDir === 'DOWN') targetR++;
  else if (playerDir === 'LEFT') targetC--;
  else if (playerDir === 'RIGHT') targetC++;

  if (targetR >= 0 && targetR < GRID_SIZE && targetC >= 0 && targetC < GRID_SIZE) {
    if (grid[targetR][targetC].wumpus && isWumpusAlive) {
      isWumpusAlive = false;
      playScreamSound();
    }
  }
}

// ===================================================
// ৬. সাউন্ড ইফেক্টস (Web Audio API)
// ===================================================
function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playStepSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(250, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.04);
}

function playGoldSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(587.33, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.15);
  gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.15);
}

function playArrowSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(600, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.08);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.08);
}

function playScreamSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(150, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.3);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.3);
}

function playDeathSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(200, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.35);
  gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.35);
}

function playWinSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.35);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.35);
}