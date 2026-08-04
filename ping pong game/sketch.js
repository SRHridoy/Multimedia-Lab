// ===================================================
// Ping Pong Game: Player vs AI Agent (Updated Score System)
// ===================================================

let playerPaddle;
let aiPaddle;
let ball;
let particles = [];

let playerScore = 0;      // Match Round Score
let aiScore = 0;          // AI Round Score
let playerPoints = 0;     // Total Player Points (Hit + Goal Bonus)
let highScore = 0;        // High Score Tracker
let comboCount = 0;       // Consecutive Hit Combo

let winningScore = 7;     // Match win target
let isGameOver = false;
let winnerText = "";

let audioCtx;

// ===================================================
// ১. সেটআপ ফাংশন (Setup)
// ===================================================
function setup() {
  createCanvas(800, 500);
  playerPaddle = new Paddle(20);             // Left side: Player
  aiPaddle = new Paddle(width - 30);         // Right side: AI Agent
  ball = new Ball();
}

// ===================================================
// ২. মূল ড্র লুপ (Draw Function)
// ===================================================
function draw() {
  background(15, 23, 42);

  // Divider Line
  stroke(255, 255, 255, 40);
  strokeWeight(3);
  for (let i = 0; i < height; i += 25) {
    line(width / 2, i, width / 2, i + 12);
  }
  noStroke();

  // Score HUD Display
  drawHUD();

  if (isGameOver) {
    drawGameOverScreen();
    return;
  }

  // Update & Render Objects
  playerPaddle.updatePlayer();
  playerPaddle.show(color(56, 189, 248)); // Blue Paddle

  aiPaddle.updateAI(ball);
  aiPaddle.show(color(244, 63, 94));     // Red Paddle

  ball.update();
  ball.show();

  // Collision & Score Logic
  // Player Paddle Hit -> Score Increase!
  if (ball.hitsPaddle(playerPaddle)) {
    ball.bounceFromPaddle(playerPaddle);
    
    // Player Hit Score & Combo Update
    comboCount++;
    let hitPoints = 10 * comboCount;
    playerPoints += hitPoints;
    if (playerPoints > highScore) {
      highScore = playerPoints;
    }

    createScoreParticles(playerPaddle.x + playerPaddle.w, ball.y, color(56, 189, 248));
    playHitSound(440);
  }

  // AI Paddle Hit
  if (ball.hitsPaddle(aiPaddle)) {
    ball.bounceFromPaddle(aiPaddle);
    playHitSound(350);
  }

  // Goal / Point Scoring Logic
  if (ball.x < 0) {
    // Player Missed
    aiScore++;
    comboCount = 0; // Combo reset
    createScoreParticles(0, ball.y, color(244, 63, 94));
    playScoreSound(false);
    checkWinner();
    ball.reset(1);
  } else if (ball.x > width) {
    // AI Missed -> Player Goal Bonus!
    playerScore++;
    playerPoints += 100; // Goal bonus
    if (playerPoints > highScore) {
      highScore = playerPoints;
    }
    
    createScoreParticles(width, ball.y, color(56, 189, 248));
    playScoreSound(true);
    checkWinner();
    ball.reset(-1);
  }

  // Particles Update
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].show();
    if (particles[i].finished()) {
      particles.splice(i, 1);
    }
  }
}

// ===================================================
// ৩. বিজয়ী নির্ধারণ ও গেম রিস্টার্ট
// ===================================================
function checkWinner() {
  if (playerScore >= winningScore) {
    isGameOver = true;
    winnerText = "YOU WIN! 🎉";
    playWinSound();
  } else if (aiScore >= winningScore) {
    isGameOver = true;
    winnerText = "AI AGENT WINS! 🤖";
    playLoseSound();
  }
}

function resetGame() {
  playerScore = 0;
  aiScore = 0;
  playerPoints = 0;
  comboCount = 0;
  isGameOver = false;
  ball.reset(1);
}

// ===================================================
// ৪. UI & HUD ডিসপ্লে
// ===================================================
function drawHUD() {
  textSize(36);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);

  // Round Scores
  fill(56, 189, 248);
  text(playerScore, width / 4, 40);

  fill(244, 63, 94);
  text(aiScore, (3 * width) / 4, 40);

  // Player Total Points & Combo Display
  textSize(14);
  fill(255);
  textAlign(LEFT, CENTER);
  text("⭐ PTS: " + playerPoints, 20, 20);

  if (comboCount > 1) {
    fill(34, 197, 94);
    text("🔥 COMBO x" + comboCount, 20, 42);
  }

  fill(255, 215, 0);
  textAlign(RIGHT, CENTER);
  text("🏆 HIGH: " + highScore, width - 20, 20);

  // Labels
  textSize(12);
  fill(200, 220, 255, 180);
  textAlign(CENTER, CENTER);
  text("PLAYER (W/S or UP/DOWN)", width / 4, 75);
  text("AI AGENT", (3 * width) / 4, 75);
}

function drawGameOverScreen() {
  fill(15, 23, 42, 220);
  rect(0, 0, width, height);

  textSize(40);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);

  if (playerScore >= winningScore) fill(56, 189, 248);
  else fill(244, 63, 94);

  text(winnerText, width / 2, height / 2 - 30);

  fill(255);
  textSize(18);
  textStyle(NORMAL);
  text("Final Score: " + playerPoints + " Points", width / 2, height / 2 + 10);

  fill(203, 213, 225);
  textSize(15);
  text("Press Space or Enter to Play Again", width / 2, height / 2 + 50);
}

function keyPressed() {
  initAudio();
  if (isGameOver && (keyCode === 32 || keyCode === ENTER)) {
    resetGame();
  }
  return false;
}

// ===================================================
// ৫. অবজেক্ট ক্লাসেস (Paddle, Ball, Particle)
// ===================================================
class Paddle {
  constructor(x) {
    this.x = x;
    this.w = 12;
    this.h = 90;
    this.y = height / 2 - this.h / 2;
    this.speed = 8;
  }

  updatePlayer() {
    if (keyIsDown(UP_ARROW) || keyIsDown(87)) {
      this.y -= this.speed;
    }
    if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) {
      this.y += this.speed;
    }
    this.y = constrain(this.y, 10, height - this.h - 10);
  }

  updateAI(ball) {
    let targetY = ball.y - this.h / 2;
    let aiSpeed = 5.2;

    if (this.y < targetY) {
      this.y += min(aiSpeed, targetY - this.y);
    } else if (this.y > targetY) {
      this.y -= min(aiSpeed, this.y - targetY);
    }

    this.y = constrain(this.y, 10, height - this.h - 10);
  }

  show(col) {
    fill(col);
    rect(this.x, this.y, this.w, this.h, 6);
  }
}

class Ball {
  constructor() {
    this.r = 10;
    this.reset(1);
  }

  reset(dir) {
    this.x = width / 2;
    this.y = height / 2;
    this.speed = 6;
    let angle = random(-PI / 4, PI / 4);
    this.vx = dir * this.speed * cos(angle);
    this.vy = this.speed * sin(angle);
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.y - this.r < 0 || this.y + this.r > height) {
      this.vy *= -1;
      playWallSound();
    }
  }

  show() {
    fill(255);
    ellipse(this.x, this.y, this.r * 2);
  }

  hitsPaddle(p) {
    return (
      this.x - this.r < p.x + p.w &&
      this.x + this.r > p.x &&
      this.y > p.y &&
      this.y < p.y + p.h
    );
  }

  bounceFromPaddle(p) {
    let diff = this.y - (p.y + p.h / 2);
    let rad = radians(45);
    let angle = map(diff, -p.h / 2, p.h / 2, -rad, rad);

    this.speed = min(this.speed + 0.4, 14);

    let dir = this.vx > 0 ? -1 : 1;
    this.vx = dir * this.speed * cos(angle);
    this.vy = this.speed * sin(angle);

    if (dir === 1) this.x = p.x + p.w + this.r + 1;
    else this.x = p.x - this.r - 1;
  }
}

// ===================================================
// ৬. পার্টিকেল সিস্টেম
// ===================================================
function createScoreParticles(x, y, col) {
  for (let i = 0; i < 20; i++) {
    particles.push(new Particle(x, y, col));
  }
}

class Particle {
  constructor(x, y, col) {
    this.x = x;
    this.y = y;
    this.vx = random(-4, 4);
    this.vy = random(-4, 4);
    this.alpha = 255;
    this.col = col;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= 10;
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
// ৭. সাউন্ড ইফেক্টস (Web Audio API)
// ===================================================
function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playHitSound(freq) {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.06);
}

function playWallSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(200, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.05);
}

function playScoreSound(isPlayer) {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(isPlayer ? 587.33 : 220, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.15);
}

function playWinSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(1046.50, audioCtx.currentTime + 0.35);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.35);
}

function playLoseSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(300, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 0.4);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.4);
}