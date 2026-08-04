// ===================================================
// Pro Pac-Man Game with p5.js
// ===================================================

let baseMap = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,0,0,0,0,1,0,0,0,0,0,0,1],
  [1,0,1,1,0,1,0,1,1,1,1,0,1],
  [1,0,1,0,0,0,0,0,0,0,1,0,1],
  [1,0,1,0,1,1,2,1,1,0,1,0,1],
  [1,0,0,0,1,2,2,2,1,0,0,0,1],
  [1,0,1,0,1,1,1,1,1,0,1,0,1],
  [1,0,1,0,0,0,0,0,0,0,1,0,1],
  [1,0,1,1,1,0,1,0,1,1,1,0,1],
  [1,0,0,0,0,0,1,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1]
];

let currentMap = [];
let tileSize = 40;
let topOffset = 60;

let pacman;
let ghosts = [];
let particles = [];

let score = 0;
let highScore = 0;
let lives = 3;
let totalDots = 0;
let eatenDots = 0;

let isGameOver = false;
let isGameWon = false;

let audioCtx;

// ===================================================
// 1. Setup Function
// ===================================================
function setup() {
  createCanvas(520, 500);
  resetGame();
}

function initMap() {
  currentMap = [];
  totalDots = 0;
  eatenDots = 0;

  for (let r = 0; r < baseMap.length; r++) {
    currentMap[r] = [];
    for (let c = 0; c < baseMap[r].length; c++) {
      let val = baseMap[r][c];
      currentMap[r][c] = val;
      if (val === 0) totalDots++;
    }
  }
}

// ===================================================
// 2. Draw Function
// ===================================================
function draw() {
  background(15, 23, 42);

  drawHUD();

  if (isGameOver || isGameWon) {
    drawGameOverScreen();
    return;
  }

  // Draw Map Walls and Dots
  drawMap();

  // Pacman update & show
  pacman.update();
  pacman.show();

  // Ghosts update & show
  for (let g of ghosts) {
    g.update();
    g.show();

    // Check Collision with Pacman
    if (dist(pacman.x, pacman.y, g.x, g.y) < 22) {
      lives--;
      createParticles(pacman.x, pacman.y, color(250, 204, 21));
      playHitSound();

      if (lives <= 0) {
        isGameOver = true;
        playGameOverSound();
      } else {
        resetPositions();
      }
    }
  }

  // Check Win Condition
  if (eatenDots >= totalDots) {
    isGameWon = true;
    playWinSound();
  }

  // Particle updates
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].show();
    if (particles[i].finished()) {
      particles.splice(i, 1);
    }
  }
}

// ===================================================
// 3. Map Rendering
// ===================================================
function drawMap() {
  for (let r = 0; r < currentMap.length; r++) {
    for (let c = 0; c < currentMap[r].length; c++) {
      let x = c * tileSize;
      let y = r * tileSize + topOffset;

      if (currentMap[r][c] === 1) {
        // Wall
        fill(30, 58, 138);
        stroke(59, 130, 246);
        strokeWeight(2);
        rect(x + 2, y + 2, tileSize - 4, tileSize - 4, 6);
        noStroke();
      } else if (currentMap[r][c] === 0) {
        // Dot
        fill(254, 240, 138);
        ellipse(x + tileSize / 2, y + tileSize / 2, 7, 7);
      }
    }
  }
}

// ===================================================
// 4. HUD & UI
// ===================================================
function drawHUD() {
  fill(30, 41, 59);
  rect(0, 0, width, topOffset);

  fill(255);
  textSize(15);
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  text("🟡 SCORE: " + score, 15, topOffset / 2);

  fill(255, 215, 0);
  textAlign(RIGHT, CENTER);
  text("🏆 HIGH: " + highScore, width - 15, topOffset / 2);

  let hearts = "";
  for (let i = 0; i < lives; i++) hearts += "❤️ ";
  textAlign(CENTER, CENTER);
  textSize(13);
  text(hearts, width / 2, topOffset / 2);
}

function drawGameOverScreen() {
  fill(15, 23, 42, 230);
  rect(0, 0, width, height);

  textAlign(CENTER, CENTER);
  textSize(36);
  textStyle(BOLD);

  if (isGameWon) {
    fill(34, 197, 94);
    text("YOU WIN! 🎉", width / 2, height / 2 - 30);
  } else {
    fill(239, 68, 68);
    text("GAME OVER! 👻", width / 2, height / 2 - 30);
  }

  fill(255);
  textSize(16);
  textStyle(NORMAL);
  text("Final Score: " + score, width / 2, height / 2 + 10);

  fill(203, 213, 225);
  textSize(14);
  text("Press Space or Click to Play Again", width / 2, height / 2 + 50);
}

// ===================================================
// 5. Input Controls
// ===================================================
function keyPressed() {
  initAudio();

  if ((isGameOver || isGameWon) && (keyCode === 32 || keyCode === ENTER)) {
    resetGame();
    return false;
  }

  if (keyCode === UP_ARROW || key === 'w') {
    pacman.setNextDir(0, -1);
  } else if (keyCode === DOWN_ARROW || key === 's') {
    pacman.setNextDir(0, 1);
  } else if (keyCode === LEFT_ARROW || key === 'a') {
    pacman.setNextDir(-1, 0);
  } else if (keyCode === RIGHT_ARROW || key === 'd') {
    pacman.setNextDir(1, 0);
  }
  return false;
}

function mousePressed() {
  initAudio();
  if (isGameOver || isGameWon) {
    resetGame();
  }
}

function resetGame() {
  score = 0;
  lives = 3;
  isGameOver = false;
  isGameWon = false;
  particles = [];
  initMap();
  resetPositions();
}

function resetPositions() {
  pacman = new Pacman(1, 1);
  ghosts = [
    new Ghost(6, 5, color(239, 68, 68)),   // Red Ghost
    new Ghost(5, 5, color(244, 114, 182)), // Pink Ghost
    new Ghost(7, 5, color(56, 189, 248))   // Cyan Ghost
  ];
}

function canMove(x, y, r) {
  let left = floor((x - r + 4) / tileSize);
  let right = floor((x + r - 4) / tileSize);
  let top = floor((y - topOffset - r + 4) / tileSize);
  let bottom = floor((y - topOffset + r - 4) / tileSize);

  if (left < 0 || right >= 13 || top < 0 || bottom >= 11) return false;

  if (
    currentMap[top][left] === 1 ||
    currentMap[top][right] === 1 ||
    currentMap[bottom][left] === 1 ||
    currentMap[bottom][right] === 1
  ) {
    return false;
  }
  return true;
}

// ===================================================
// 6. Object Classes (Pacman & Ghost)
// ===================================================
class Pacman {
  constructor(c, r) {
    this.r = 14;
    this.x = c * tileSize + tileSize / 2;
    this.y = r * tileSize + tileSize / 2 + topOffset;
    this.dirX = 0;
    this.dirY = 0;
    this.nextDirX = 0;
    this.nextDirY = 0;
    this.speed = 2.5;
    this.mouthAngle = 0.2;
    this.mouthSpeed = 0.03;
  }

  setNextDir(dx, dy) {
    this.nextDirX = dx;
    this.nextDirY = dy;
  }

  update() {
    if (this.nextDirX !== 0 || this.nextDirY !== 0) {
      let testX = this.x + this.nextDirX * this.speed;
      let testY = this.y + this.nextDirY * this.speed;
      if (canMove(testX, testY, this.r)) {
        this.dirX = this.nextDirX;
        this.dirY = this.nextDirY;
      }
    }

    let newX = this.x + this.dirX * this.speed;
    let newY = this.y + this.dirY * this.speed;

    if (canMove(newX, newY, this.r)) {
      this.x = newX;
      this.y = newY;
    }

    let col = floor(this.x / tileSize);
    let row = floor((this.y - topOffset) / tileSize);

    if (row >= 0 && row < 11 && col >= 0 && col < 13) {
      if (currentMap[row][col] === 0) {
        currentMap[row][col] = 2; // Empty
        score += 10;
        eatenDots++;
        if (score > highScore) highScore = score;
        playEatSound();
      }
    }

    this.mouthAngle += this.mouthSpeed;
    if (this.mouthAngle > 0.45 || this.mouthAngle < 0.05) {
      this.mouthSpeed *= -1;
    }
  }

  show() {
    push();
    translate(this.x, this.y);

    let angle = 0;
    if (this.dirX === 1) angle = 0;
    else if (this.dirX === -1) angle = PI;
    else if (this.dirY === 1) angle = HALF_PI;
    else if (this.dirY === -1) angle = -HALF_PI;

    rotate(angle);

    fill(250, 204, 21);
    noStroke();
    arc(0, 0, this.r * 2, this.r * 2, this.mouthAngle, TWO_PI - this.mouthAngle, PIE);

    pop();
  }
}

class Ghost {
  constructor(c, r, col) {
    this.r = 13;
    this.x = c * tileSize + tileSize / 2;
    this.y = r * tileSize + tileSize / 2 + topOffset;
    this.col = col;
    this.speed = 1.8;
    this.dirs = [
      { x: 1, y: 0 },
      { x: -1, y: 0 },
      { x: 0, y: 1 },
      { x: 0, y: -1 }
    ];
    this.currentDir = random(this.dirs);
  }

  update() {
    let newX = this.x + this.currentDir.x * this.speed;
    let newY = this.y + this.currentDir.y * this.speed;

    if (!canMove(newX, newY, this.r) || random(1) < 0.02) {
      let validDirs = [];
      for (let d of this.dirs) {
        if (canMove(this.x + d.x * this.speed * 2, this.y + d.y * this.speed * 2, this.r)) {
          validDirs.push(d);
        }
      }
      if (validDirs.length > 0) {
        this.currentDir = random(validDirs);
      }
    } else {
      this.x = newX;
      this.y = newY;
    }
  }

  show() {
    push();
    translate(this.x, this.y);

    fill(this.col);
    noStroke();

    arc(0, -2, this.r * 2, this.r * 2, PI, 0);
    rect(-this.r, -2, this.r * 2, this.r, 0, 0, 4, 4);

    fill(255);
    ellipse(-4, -4, 6, 8);
    ellipse(4, -4, 6, 8);

    fill(30, 58, 138);
    ellipse(-4 + this.currentDir.x * 1.5, -4 + this.currentDir.y * 1.5, 3, 3);
    ellipse(4 + this.currentDir.x * 1.5, -4 + this.currentDir.y * 1.5, 3, 3);

    pop();
  }
}

// ===================================================
// 7. Particle System
// ===================================================
function createParticles(x, y, col) {
  for (let i = 0; i < 12; i++) {
    particles.push(new Particle(x, y, col));
  }
}

class Particle {
  constructor(x, y, col) {
    this.x = x;
    this.y = y;
    this.vx = random(-3, 3);
    this.vy = random(-3, 3);
    this.alpha = 255;
    this.col = col;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= 12;
  }

  show() {
    noStroke();
    fill(red(this.col), green(this.col), blue(this.col), this.alpha);
    ellipse(this.x, this.y, 5);
  }

  finished() {
    return this.alpha < 0;
  }
}

// ===================================================
// 8. Sound Effects (Web Audio API)
// ===================================================
function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playEatSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(400, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.04);
  gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.04);
}

function playHitSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(300, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 0.2);
  gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.2);
}

function playWinSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.3);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.3);
}

function playGameOverSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(250, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.4);
  gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.4);
}