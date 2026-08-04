// ===================================================
// Classic Snake Game with Dual Controls (WASD + Arrows)
// ===================================================

let snake;
let food;
let scl = 20; // গ্রিড সাইজ
let score = 0;
let highScore = 0;
let isGameOver = false;

let audioCtx;

// ===================================================
// ১. সেটআপ ফাংশন (Setup)
// ===================================================
function setup() {
  createCanvas(600, 600);
  frameRate(6);
  snake = new Snake();
  pickLocation();
}

// ===================================================
// ২. খাবারের পজিশন
// ===================================================
function pickLocation() {
  let cols = floor(width / scl);
  let rows = floor((height - 50) / scl);
  food = createVector(floor(random(cols)), floor(random(rows)));
  food.mult(scl);
  food.y += 50;
}

// ===================================================
// ৩. মূল ড্র লুপ (Draw Function)
// ===================================================
function draw() {
  background(15, 23, 42);

  // ---- ৩.১. স্কোরবার হেডার ----
  fill(30, 41, 59);
  rect(0, 0, width, 50);
  
  fill(255);
  textSize(16);
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  text("🐍 Score: " + score, 20, 25);
  
  textAlign(RIGHT, CENTER);
  fill(255, 215, 0);
  text("🏆 High Score: " + highScore, width - 20, 25);

  if (isGameOver) {
    // ---- ৩.২. গেম ওভার স্ক্রিন ----
    fill(239, 68, 68);
    textSize(36);
    textAlign(CENTER, CENTER);
    text("GAME OVER!", width / 2, height / 2 - 20);

    fill(203, 213, 225);
    textSize(16);
    textStyle(NORMAL);
    text("Press Space or Enter to Play Again", width / 2, height / 2 + 30);
    return;
  }

  // ---- ৩.৩. খাবার আঁকা ----
  fill(239, 68, 68);
  rect(food.x, food.y, scl, scl, 5);

  // ---- ৩.৪. সাপ আপডেট ও আঁকা ----
  if (snake.eat(food)) {
    score += 10;
    if (score > highScore) {
      highScore = score;
    }
    playEatSound();
    pickLocation();
  }

  snake.death();
  snake.update();
  snake.show();
}

// ===================================================
// ৪. কিবোর্ড কন্ট্রোল (Arrow Keys + WASD গ্যারান্টিড)
// ===================================================
function keyPressed() {
  initAudio();

  if (isGameOver) {
    if (keyCode === 32 || keyCode === ENTER) {
      resetGame();
    }
    return false;
  }

  // UP: ⬆️ (38 / UP_ARROW) অথবা W
  if ((keyCode === UP_ARROW || keyCode === 38 || key === 'w' || key === 'W') && snake.yspeed !== 1) {
    snake.dir(0, -1);
  } 
  // DOWN: ⬇️ (40 / DOWN_ARROW) অথবা S
  else if ((keyCode === DOWN_ARROW || keyCode === 40 || key === 's' || key === 'S') && snake.yspeed !== -1) {
    snake.dir(0, 1);
  } 
  // RIGHT: ➡️ (39 / RIGHT_ARROW) অথবা D
  else if ((keyCode === RIGHT_ARROW || keyCode === 39 || key === 'd' || key === 'D') && snake.xspeed !== -1) {
    snake.dir(1, 0);
  } 
  // LEFT: ⬅️ (37 / LEFT_ARROW) অথবা A
  else if ((keyCode === LEFT_ARROW || keyCode === 37 || key === 'a' || key === 'A') && snake.xspeed !== 1) {
    snake.dir(-1, 0);
  }

  // পেজ যেন অ্যারো কি চাপলে স্ক্রোল না করে
  return false;
}

// ===================================================
// ৫. গেম রিস্টার্ট
// ===================================================
function resetGame() {
  score = 0;
  snake = new Snake();
  isGameOver = false;
  pickLocation();
}

// ===================================================
// ৬. সাপের ক্লাস (Snake Class)
// ===================================================
class Snake {
  constructor() {
    this.x = width / 2;
    this.y = height / 2 + 30;
    this.xspeed = 1;
    this.yspeed = 0;
    this.total = 0;
    this.tail = [];
  }

  dir(x, y) {
    this.xspeed = x;
    this.yspeed = y;
  }

  eat(pos) {
    let d = dist(this.x, this.y, pos.x, pos.y);
    if (d < 1) {
      this.total++;
      return true;
    } else {
      return false;
    }
  }

  death() {
    if (this.x < 0 || this.x >= width || this.y < 50 || this.y >= height) {
      this.triggerGameOver();
      return;
    }

    for (let i = 0; i < this.tail.length; i++) {
      let pos = this.tail[i];
      let d = dist(this.x, this.y, pos.x, pos.y);
      if (d < 1) {
        this.triggerGameOver();
        return;
      }
    }
  }

  triggerGameOver() {
    isGameOver = true;
    playGameOverSound();
  }

  update() {
    for (let i = 0; i < this.tail.length - 1; i++) {
      this.tail[i] = this.tail[i + 1];
    }
    if (this.total >= 1) {
      this.tail[this.total - 1] = createVector(this.x, this.y);
    }

    this.x = this.x + this.xspeed * scl;
    this.y = this.y + this.yspeed * scl;
  }

  show() {
    fill(34, 197, 94);
    for (let i = 0; i < this.tail.length; i++) {
      rect(this.tail[i].x, this.tail[i].y, scl - 1, scl - 1, 4);
    }
    fill(74, 222, 128);
    rect(this.x, this.y, scl - 1, scl - 1, 4);
  }
}

// ===================================================
// ৭. সাউন্ড লজিক
// ===================================================
function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playEatSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator();
  let gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(587.33, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.08);

  gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.08);
}

function playGameOverSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator();
  let gain = audioCtx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(300, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 0.3);

  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.3);
}