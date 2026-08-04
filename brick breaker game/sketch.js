// ===================================================
// Pro Brick Breaker Game with p5.js & Web Audio API
// ===================================================

let paddle;
let ball;
let bricks = [];
let particles = [];
let powerups = [];

let score = 0;
let highScore = 0;
let level = 1;
let lives = 3;
let isGameOver = false;
let isGameWon = false;

let audioCtx;

// ===================================================
// ১. সেটআপ ফাংশন (Setup)
// ===================================================
function setup() {
  createCanvas(600, 700);
  paddle = new Paddle();
  ball = new Ball();
  generateBricks();
}

// ===================================================
// ২. মূল ড্র লুপ (Draw Function)
// ===================================================
function draw() {
  background(15, 23, 42);

  // ---- ২.১. প্রফেশনাল HUD হেডার ----
  drawHUD();

  if (isGameOver) {
    drawGameOverScreen();
    return;
  }

  if (isGameWon) {
    drawWinScreen();
    return;
  }

  // ---- ২.২. প্যাডেল ও বল আপডেট ----
  paddle.update();
  paddle.show();

  ball.update();
  ball.show();

  // বল ও প্যাডেলের ধাক্কা
  if (ball.hitsPaddle(paddle)) {
    playBounceSound(400);
  }

  // বল নিচে পড়ে গেলে
  if (ball.offBottom()) {
    lives--;
    playLoseLifeSound();
    if (lives <= 0) {
      isGameOver = true;
      playGameOverSound();
    } else {
      ball.reset();
      paddle.reset();
    }
  }

  // ---- ২.৩. ব্রিক বা ইটের লজিক ----
  let allBroken = true;
  for (let i = bricks.length - 1; i >= 0; i--) {
    bricks[i].show();

    if (!bricks[i].broken) {
      allBroken = false;

      if (ball.hitsBrick(bricks[i])) {
        bricks[i].hp--;

        if (bricks[i].hp <= 0) {
          bricks[i].broken = true;
          score += bricks[i].points;
          if (score > highScore) highScore = score;

          // পার্টিকেল এক্সপ্লোশন
          createParticles(bricks[i].x + bricks[i].w / 2, bricks[i].y + bricks[i].h / 2, bricks[i].col);
          playBreakSound();

          // পাওয়ার-আপ ড্রপ (২০% চান্স)
          if (random(1) < 0.20) {
            powerups.push(new PowerUp(bricks[i].x + bricks[i].w / 2, bricks[i].y + bricks[i].h / 2));
          }
        } else {
          playBounceSound(600); // ব্রিক সম্পূর্ণ না ভাঙলে হালকা হিট সাউন্ড
        }
      }
    }
  }

  // সব ইট ভাঙলে লেভেল কমপ্লিট
  if (allBroken) {
    level++;
    playWinSound();
    if (level > 3) {
      isGameWon = true;
    } else {
      generateBricks();
      ball.reset();
      paddle.reset();
    }
  }

  // ---- ২.৪. পাওয়ার-আপ লজিক ----
  for (let i = powerups.length - 1; i >= 0; i--) {
    powerups[i].update();
    powerups[i].show();

    if (powerups[i].hits(paddle)) {
      applyPowerUp(powerups[i].type);
      playPowerUpSound();
      powerups.splice(i, 1);
    } else if (powerups[i].offscreen()) {
      powerups.splice(i, 1);
    }
  }

  // ---- ২.৫. পার্টিকেল অ্যানিমেশন ----
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].show();
    if (particles[i].finished()) {
      particles.splice(i, 1);
    }
  }
}

// ===================================================
// ৩. ব্রিক / ইট জেনারেট করার লজিক (Level Based)
// ===================================================
function generateBricks() {
  bricks = [];
  let rows = 4 + level;
  let cols = 7;
  let w = 70;
  let h = 22;
  let padding = 10;
  let offsetLeft = (width - (cols * (w + padding) - padding)) / 2;
  let offsetTop = 80;

  let colors = [
    color(239, 68, 68),   // লাল
    color(249, 115, 22),  // কমলা
    color(234, 179, 8),   // হলুদ
    color(34, 197, 94),   // সবুজ
    color(56, 189, 248)   // নীল
  ];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let x = offsetLeft + c * (w + padding);
      let y = offsetTop + r * (h + padding);
      let hp = (r === 0 && level > 1) ? 2 : 1; // ১ম সারির ইটগুলোতে ২ শট লাগবে
      let col = colors[r % colors.length];
      let points = (rows - r) * 10;

      bricks.push(new Brick(x, y, w, h, col, hp, points));
    }
  }
}

// ===================================================
// ৪. পাওয়ার-আপ প্রয়োগ
// ===================================================
function applyPowerUp(type) {
  if (type === 'E') {
    paddle.w = min(paddle.w + 30, 160); // প্যাডেল বড় করা
  } else if (type === 'L') {
    lives = min(lives + 1, 5); // অতিরিক্ত লাইফ
  } else if (type === 'F') {
    ball.isFireball = true; // ফায়ারবল (স্পিড ও গ্লো)
    setTimeout(() => { ball.isFireball = false; }, 8000);
  }
}

// ===================================================
// ৫. UI & HUD ডিসপ্লে
// ===================================================
function drawHUD() {
  fill(15, 23, 42, 230);
  rect(0, 0, width, 55);

  fill(255);
  textSize(15);
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  text("🧱 SCORE: " + score, 15, 20);

  fill(56, 189, 248);
  text("⭐ LEVEL: " + level, 160, 20);

  fill(255, 215, 0);
  textAlign(RIGHT, CENTER);
  text("🏆 HIGH: " + highScore, width - 15, 20);

  let hearts = "";
  for (let i = 0; i < lives; i++) hearts += "❤️ ";
  textAlign(LEFT, CENTER);
  textSize(14);
  text("LIVES: " + hearts, 15, 42);
}

function drawGameOverScreen() {
  fill(239, 68, 68);
  textSize(38);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text("GAME OVER!", width / 2, height / 2 - 20);

  fill(203, 213, 225);
  textSize(16);
  textStyle(NORMAL);
  text("Final Score: " + score, width / 2, height / 2 + 20);
  text("Press Space or Enter to Play Again", width / 2, height / 2 + 50);
}

function drawWinScreen() {
  fill(34, 197, 94);
  textSize(38);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text("YOU WIN! 🏆", width / 2, height / 2 - 20);

  fill(203, 213, 225);
  textSize(16);
  textStyle(NORMAL);
  text("You completed all levels! Final Score: " + score, width / 2, height / 2 + 20);
  text("Press Space or Enter to Play Again", width / 2, height / 2 + 50);
}

// ===================================================
// ৬. কিবোর্ড ও ইনপুট কন্ট্রোল
// ===================================================
function keyPressed() {
  initAudio();

  if (isGameOver || isGameWon) {
    if (keyCode === 32 || keyCode === ENTER) {
      resetGame();
    }
    return false;
  }
}

function resetGame() {
  score = 0;
  level = 1;
  lives = 3;
  isGameOver = false;
  isGameWon = false;
  paddle.reset();
  ball.reset();
  generateBricks();
}

// ===================================================
// ৭. অবজেক্ট ক্লাসেস (Paddle, Ball, Brick, PowerUp)
// ===================================================
class Paddle {
  constructor() {
    this.w = 100;
    this.h = 15;
    this.reset();
  }

  reset() {
    this.x = width / 2 - this.w / 2;
    this.y = height - 40;
    this.speed = 8;
  }

  update() {
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) this.x -= this.speed;
    if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) this.x += this.speed;
    this.x = constrain(this.x, 0, width - this.w);
  }

  show() {
    fill(244, 63, 94);
    rect(this.x, this.y, this.w, this.h, 8);
  }
}

class Ball {
  constructor() {
    this.r = 8;
    this.reset();
  }

  reset() {
    this.x = width / 2;
    this.y = height - 60;
    this.vx = random(-3, 3);
    this.vy = -6;
    this.isFireball = false;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    // ওয়ালের সাথে ধাক্কা
    if (this.x - this.r < 0 || this.x + this.r > width) {
      this.vx *= -1;
      playBounceSound(300);
    }
    if (this.y - this.r < 55) {
      this.vy *= -1;
      playBounceSound(300);
    }
  }

  show() {
    if (this.isFireball) {
      fill(249, 115, 22);
      ellipse(this.x, this.y, (this.r + 3) * 2);
    } else {
      fill(255);
      ellipse(this.x, this.y, this.r * 2);
    }
  }

  hitsPaddle(p) {
    if (this.y + this.r >= p.y && this.y - this.r <= p.y + p.h) {
      if (this.x >= p.x && this.x <= p.x + p.w) {
        // বলের রিফ্লেকশন এঙ্গেল পরিবর্তন
        let hitPoint = (this.x - (p.x + p.w / 2)) / (p.w / 2);
        this.vx = hitPoint * 6;
        this.vy = -abs(this.vy);
        return true;
      }
    }
    return false;
  }

  hitsBrick(b) {
    if (this.x + this.r > b.x && this.x - this.r < b.x + b.w &&
        this.y + this.r > b.y && this.y - this.r < b.y + b.h) {
      this.vy *= -1;
      return true;
    }
    return false;
  }

  offBottom() {
    return this.y - this.r > height;
  }
}

class Brick {
  constructor(x, y, w, h, col, hp, points) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.col = col;
    this.hp = hp;
    this.maxHp = hp;
    this.points = points;
    this.broken = false;
  }

  show() {
    if (this.broken) return;

    fill(this.col);
    rect(this.x, this.y, this.w, this.h, 4);

    // ২-হিট ইটের জন্য মার্কার
    if (this.maxHp > 1 && this.hp === 2) {
      fill(0, 80);
      rect(this.x + 4, this.y + 4, this.w - 8, this.h - 8, 2);
    }
  }
}

class PowerUp {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.r = 12;
    this.speed = 2.5;

    let types = ['E', 'L', 'F'];
    this.type = random(types);
  }

  update() { this.y += this.speed; }

  show() {
    if (this.type === 'E') fill(56, 189, 248);
    else if (this.type === 'L') fill(239, 68, 68);
    else fill(249, 115, 22);

    ellipse(this.x, this.y, this.r * 2);
    fill(255);
    textSize(11);
    textAlign(CENTER, CENTER);
    text(this.type, this.x, this.y);
  }

  hits(p) {
    return (this.y + this.r >= p.y && this.x >= p.x && this.x <= p.x + p.w);
  }

  offscreen() { return this.y > height; }
}

// ===================================================
// ৮. পার্টিকেল সিস্টেম (Explosion Particles)
// ===================================================
function createParticles(x, y, col) {
  for (let i = 0; i < 10; i++) {
    particles.push(new Particle(x, y, col));
  }
}

class Particle {
  constructor(x, y, col) {
    this.x = x;
    this.y = y;
    this.vx = random(-2, 2);
    this.vy = random(-2, 2);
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
    ellipse(this.x, this.y, 4);
  }

  finished() { return this.alpha < 0; }
}

// ===================================================
// ৯. সাউন্ড ইফেক্টস (Web Audio API)
// ===================================================
function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playBounceSound(freq) {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.05);
}

function playBreakSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(500, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.08);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.08);
}

function playPowerUpSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(400, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(900, audioCtx.currentTime + 0.15);
  gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.15);
}

function playLoseLifeSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(250, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 0.25);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.25);
}

function playGameOverSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(350, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.5);
  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.5);
}

function playWinSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
  osc.frequency.exponentialRampToValueAtTime(1046.50, audioCtx.currentTime + 0.3); // C6
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.3);
}