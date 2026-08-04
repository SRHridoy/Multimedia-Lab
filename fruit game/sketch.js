// ===================================================
// Pro Fruit Catcher Game with Web Audio API
// ===================================================

let basket;
let items = [];
let particles = [];

let score = 0;
let highScore = 0;
let lives = 3;
let isGameOver = false;

let audioCtx;

// ===================================================
// ১. সেটআপ ফাংশন (Setup)
// ===================================================
function setup() {
  createCanvas(500, 650);
  basket = new Basket();
}

// ===================================================
// ২. মূল ড্র লুপ (Draw Function)
// ===================================================
function draw() {
  background(15, 23, 42);

  // ---- ২.১. ব্যাকগ্রাউন্ড হালকা ডিজাইন ----
  stroke(255, 255, 255, 5);
  for (let i = 0; i < height; i += 40) {
    line(0, i, width, i);
  }
  noStroke();

  // ---- ২.২. HUD স্কোর ডিসপ্লে ----
  drawHUD();

  if (isGameOver) {
    drawGameOverScreen();
    return;
  }

  // ---- ২.৩. ঝুড়ি (Basket) আপডেট ----
  basket.update();
  basket.show();

  // ---- ২.৪. আইটেম (Fruit/Bomb) জেনারেট ও আপডেট ----
  if (frameCount % 35 === 0) {
    items.push(new Item());
  }

  for (let i = items.length - 1; i >= 0; i--) {
    items[i].update();
    items[i].show();

    // ঝুড়িতে আইটেম পড়ার লজিক
    if (items[i].hits(basket)) {
      if (items[i].type === 'bomb') {
        lives--;
        createParticles(items[i].x, items[i].y, color(239, 68, 68));
        playBombSound();

        if (lives <= 0) {
          isGameOver = true;
          playGameOverSound();
        }
      } else {
        score += items[i].points;
        if (score > highScore) highScore = score;
        createParticles(items[i].x, items[i].y, items[i].col);
        playCatchSound();
      }
      items.splice(i, 1);
    } 
    // মাটিতে ফল পড়ে মিস হলে লাইফ কমা (বোমা মিস হলে কোনো ক্ষতি নেই)
    else if (items[i].offscreen()) {
      if (items[i].type !== 'bomb') {
        lives--;
        playMissSound();
        if (lives <= 0) {
          isGameOver = true;
          playGameOverSound();
        }
      }
      items.splice(i, 1);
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
// ৩. HUD & UI ডিসপ্লে
// ===================================================
function drawHUD() {
  fill(30, 41, 59);
  rect(0, 0, width, 55);

  fill(255);
  textSize(16);
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  text("🍎 SCORE: " + score, 15, 20);

  fill(255, 215, 0);
  textAlign(RIGHT, CENTER);
  text("🏆 HIGH: " + highScore, width - 15, 20);

  let hearts = "";
  for (let i = 0; i < lives; i++) hearts += "❤️ ";
  textAlign(LEFT, CENTER);
  textSize(14);
  text("LIVES: " + hearts, 15, 40);
}

function drawGameOverScreen() {
  fill(15, 23, 42, 230);
  rect(0, 0, width, height);

  fill(239, 68, 68);
  textSize(38);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text("GAME OVER!", width / 2, height / 2 - 20);

  fill(255);
  textSize(16);
  textStyle(NORMAL);
  text("Final Score: " + score, width / 2, height / 2 + 20);

  fill(203, 213, 225);
  textSize(14);
  text("Press Space, Enter or Click to Play Again", width / 2, height / 2 + 55);
}

function keyPressed() {
  initAudio();
  if (isGameOver && (keyCode === 32 || keyCode === ENTER)) {
    resetGame();
  }
  return false;
}

function mousePressed() {
  initAudio();
  if (isGameOver) {
    resetGame();
  }
}

function resetGame() {
  score = 0;
  lives = 3;
  items = [];
  particles = [];
  isGameOver = false;
}

// ===================================================
// ৪. অবজেক্ট ক্লাসেস (Basket, Item, Particle)
// ===================================================
class Basket {
  constructor() {
    this.w = 90;
    this.h = 22;
    this.y = height - 45;
    this.x = width / 2;
    this.speed = 9;
  }

  update() {
    // মাউস এবং কিবোর্ড দুটো দিয়েই কন্ট্রোল করা যাবে
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
      this.x -= this.speed;
    } else if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
      this.x += this.speed;
    } else if (mouseX > 0 && mouseX < width) {
      this.x = mouseX;
    }

    this.x = constrain(this.x, this.w / 2, width - this.w / 2);
  }

  show() {
    // ঝুড়ির ডিজাইন
    fill(180, 83, 9);
    rect(this.x - this.w / 2, this.y, this.w, this.h, 6);
    fill(217, 119, 6);
    rect(this.x - this.w / 2 + 4, this.y + 4, this.w - 8, this.h - 8, 4);
  }
}

class Item {
  constructor() {
    this.x = random(25, width - 25);
    this.y = -20;
    this.r = 16;
    this.speed = random(3, 6);

    // টাইপ নির্ধারণ (৮০% চান্স ফল, ২০% চান্স বোমা)
    let rand = random(1);
    if (rand < 0.2) {
      this.type = 'bomb';
      this.col = color(30);
    } else if (rand < 0.5) {
      this.type = 'apple';
      this.col = color(239, 68, 68);
      this.points = 10;
    } else if (rand < 0.8) {
      this.type = 'orange';
      this.col = color(249, 115, 22);
      this.points = 15;
    } else {
      this.type = 'golden';
      this.col = color(234, 179, 8);
      this.points = 30;
    }
  }

  update() {
    this.y += this.speed;
  }

  show() {
    fill(this.col);
    ellipse(this.x, this.y, this.r * 2);

    // ফলের পাতা বা বোমার সলতে আঁকা
    if (this.type === 'bomb') {
      stroke(239, 68, 68);
      strokeWeight(2);
      line(this.x, this.y - this.r, this.x + 4, this.y - this.r - 6);
      noStroke();
    } else {
      fill(34, 197, 94);
      ellipse(this.x + 4, this.y - this.r, 8, 4);
    }
  }

  hits(basket) {
    if (this.y + this.r >= basket.y && this.y - this.r <= basket.y + basket.h) {
      if (this.x >= basket.x - basket.w / 2 && this.x <= basket.x + basket.w / 2) {
        return true;
      }
    }
    return false;
  }

  offscreen() {
    return this.y > height + this.r;
  }
}

// ===================================================
// ৫. পার্টিকেল সিস্টেম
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
// ৬. সাউন্ড ইফেক্টস (Web Audio API)
// ===================================================
function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playCatchSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(500, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(900, audioCtx.currentTime + 0.07);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.07);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.07);
}

function playBombSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(120, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + 0.2);
  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.2);
}

function playMissSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(220, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.15);
  gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.15);
}

function playGameOverSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(300, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.4);
  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.4);
}