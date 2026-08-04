// ===================================================
// Pro Highway Car Racing Game with p5.js
// ===================================================

let playerCar;
let enemyCars = [];
let coins = [];
let roadLines = [];
let particles = [];

let score = 0;
let highScore = 0;
let speed = 7;
let lives = 3;
let isGameOver = false;

let roadWidth = 340;
let roadLeft;
let roadRight;

let audioCtx;

// ===================================================
// ১. সেটআপ ফাংশন (Setup)
// ===================================================
function setup() {
  createCanvas(500, 700);
  roadLeft = (width - roadWidth) / 2;
  roadRight = roadLeft + roadWidth;

  playerCar = new PlayerCar();

  // রোড মার্কিং লাইন তৈরি
  for (let i = 0; i < 8; i++) {
    roadLines.push(i * 100);
  }
}

// ===================================================
// ২. মূল ড্র লুপ (Draw Function)
// ===================================================
function draw() {
  background(34, 197, 94); // ঘাস (সবুজ ব্যাকগ্রাউন্ড)

  // ---- ২.১. হাইওয়ে রোড অঙ্কন ----
  fill(50, 55, 65);
  rect(roadLeft, 0, roadWidth, height);

  // রোডের হলুদ সাইড লাইন
  stroke(234, 179, 8);
  strokeWeight(4);
  line(roadLeft + 5, 0, roadLeft + 5, height);
  line(roadRight - 5, 0, roadRight - 5, height);
  noStroke();

  // সেন্টারের অ্যানিমেটেড লেন লাইন
  fill(255, 255, 255, 200);
  for (let i = 0; i < roadLines.length; i++) {
    rect(width / 2 - 4, roadLines[i], 8, 40);
    roadLines[i] += speed;
    if (roadLines[i] > height) {
      roadLines[i] = -50;
    }
  }

  // ---- ২.২. স্কোর ও HUD ----
  drawHUD();

  if (isGameOver) {
    drawGameOverScreen();
    return;
  }

  // ---- ২.৩. প্লেয়ার কার আপডেট ----
  playerCar.update();
  playerCar.show();

  // স্কোর ও স্পিড বাড়ানো
  score += 1;
  if (score > highScore) highScore = score;
  speed = 7 + floor(score / 300) * 0.8; // সময়ের সাথে স্পিড বাড়ে

  // ---- ২.৪. কয়েন জেনারেট ও আপডেট ----
  if (frameCount % 60 === 0) {
    coins.push(new Coin());
  }

  for (let i = coins.length - 1; i >= 0; i--) {
    coins[i].update();
    coins[i].show();

    if (coins[i].hits(playerCar)) {
      score += 100;
      playCoinSound();
      createParticles(coins[i].x, coins[i].y, color(234, 179, 8));
      coins.splice(i, 1);
    } else if (coins[i].offscreen()) {
      coins.splice(i, 1);
    }
  }

  // ---- ২.৫. শত্রু ট্রাফিক কার আপডেট ----
  if (frameCount % max(20, 50 - floor(score / 200)) === 0) {
    enemyCars.push(new EnemyCar());
  }

  for (let i = enemyCars.length - 1; i >= 0; i--) {
    enemyCars[i].update();
    enemyCars[i].show();

    // এক্সিডেন্ট / ধাক্কা লাগা
    if (enemyCars[i].hits(playerCar)) {
      lives--;
      createParticles(playerCar.x, playerCar.y - 20, color(239, 68, 68));
      playCrashSound();
      enemyCars.splice(i, 1);

      if (lives <= 0) {
        isGameOver = true;
        playGameOverSound();
      }
    } else if (enemyCars[i].offscreen()) {
      enemyCars.splice(i, 1);
    }
  }

  // ---- ২.৬. পার্টিকেল অ্যানিমেশন ----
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
  fill(15, 23, 42, 230);
  rect(0, 0, width, 55);

  fill(255);
  textSize(15);
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  text("🏁 SCORE: " + score, 15, 20);

  fill(234, 179, 8);
  text("⚡ SPEED: " + floor(speed * 15) + " km/h", 160, 20);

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
  fill(15, 23, 42, 230);
  rect(0, 0, width, height);

  fill(239, 68, 68);
  textSize(40);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text("CRASHED! 💥", width / 2, height / 2 - 30);

  fill(255);
  textSize(18);
  textStyle(NORMAL);
  text("Final Distance: " + score + " m", width / 2, height / 2 + 10);

  fill(203, 213, 225);
  textSize(15);
  text("Press Space or Enter to Drive Again", width / 2, height / 2 + 50);
}

function keyPressed() {
  initAudio();
  if (isGameOver && (keyCode === 32 || keyCode === ENTER)) {
    resetGame();
  }
  return false;
}

function resetGame() {
  score = 0;
  speed = 7;
  lives = 3;
  isGameOver = false;
  enemyCars = [];
  coins = [];
  particles = [];
  playerCar = new PlayerCar();
}

// ===================================================
// ৪. অবজেক্ট ক্লাসেস (PlayerCar, EnemyCar, Coin, Particle)
// ===================================================
class PlayerCar {
  constructor() {
    this.w = 40;
    this.h = 75;
    this.x = width / 2;
    this.y = height - 100;
    this.moveSpeed = 7;
  }

  update() {
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) this.x -= this.moveSpeed; // Left / A
    if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) this.x += this.moveSpeed; // Right / D
    if (keyIsDown(UP_ARROW) || keyIsDown(87)) this.y -= 2; // Up Boost
    if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) this.y += 2; // Slow down

    this.x = constrain(this.x, roadLeft + this.w / 2 + 10, roadRight - this.w / 2 - 10);
    this.y = constrain(this.y, 100, height - this.h / 2 - 10);
  }

  show() {
    push();
    translate(this.x, this.y);

    // চাকা (Wheels)
    fill(20);
    rect(-this.w / 2 - 3, -this.h / 2 + 10, 6, 16, 2);
    rect(this.w / 2 - 3, -this.h / 2 + 10, 6, 16, 2);
    rect(-this.w / 2 - 3, this.h / 2 - 26, 6, 16, 2);
    rect(this.w / 2 - 3, this.h / 2 - 26, 6, 16, 2);

    // বডি (লাল স্পোর্টস কার)
    fill(239, 68, 68);
    rect(-this.w / 2, -this.h / 2, this.w, this.h, 10);

    // কাচ / উইন্ডশিল্ড
    fill(15, 23, 42);
    rect(-this.w / 2 + 5, -this.h / 2 + 20, this.w - 10, 18, 4);

    // হেডলাইট
    fill(254, 240, 138);
    ellipse(-this.w / 2 + 7, -this.h / 2 + 4, 8, 6);
    ellipse(this.w / 2 - 7, -this.h / 2 + 4, 8, 6);

    pop();
  }
}

class EnemyCar {
  constructor() {
    this.w = 40;
    this.h = 75;
    this.x = random(roadLeft + this.w / 2 + 15, roadRight - this.w / 2 - 15);
    this.y = -100;
    this.speed = random(2, 5);
    this.col = color(random([56, 147, 220]), random([100, 200, 100]), random([200, 100, 255]));
  }

  update() {
    this.y += speed + this.speed;
  }

  show() {
    push();
    translate(this.x, this.y);

    fill(20);
    rect(-this.w / 2 - 3, -this.h / 2 + 10, 6, 16, 2);
    rect(this.w / 2 - 3, -this.h / 2 + 10, 6, 16, 2);
    rect(-this.w / 2 - 3, this.h / 2 - 26, 6, 16, 2);
    rect(this.w / 2 - 3, this.h / 2 - 26, 6, 16, 2);

    fill(this.col);
    rect(-this.w / 2, -this.h / 2, this.w, this.h, 10);

    fill(15, 23, 42);
    rect(-this.w / 2 + 5, -this.h / 2 + 35, this.w - 10, 18, 4);

    pop();
  }

  hits(player) {
    return (
      abs(this.x - player.x) < (this.w + player.w) / 2 - 6 &&
      abs(this.y - player.y) < (this.h + player.h) / 2 - 6
    );
  }

  offscreen() { return this.y > height + 100; }
}

class Coin {
  constructor() {
    this.r = 12;
    this.x = random(roadLeft + 30, roadRight - 30);
    this.y = -50;
  }

  update() { this.y += speed; }

  show() {
    fill(234, 179, 8);
    ellipse(this.x, this.y, this.r * 2);
    fill(255);
    textSize(12);
    textAlign(CENTER, CENTER);
    text("$", this.x, this.y);
  }

  hits(player) {
    let d = dist(this.x, this.y, player.x, player.y);
    return d < this.r + player.w / 2;
  }

  offscreen() { return this.y > height + 50; }
}

function createParticles(x, y, col) {
  for (let i = 0; i < 15; i++) {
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
    ellipse(this.x, this.y, 6);
  }

  finished() { return this.alpha < 0; }
}

// ===================================================
// ৫. সাউন্ড ইফেক্টস (Web Audio API)
// ===================================================
function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playCoinSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(987.77, audioCtx.currentTime); // B5
  osc.frequency.exponentialRampToValueAtTime(1318.51, audioCtx.currentTime + 0.1); // E6
  gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.1);
}

function playCrashSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(150, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + 0.25);
  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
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