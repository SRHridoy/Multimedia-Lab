// ===================================================
// Pro Road Crosser Game (Frogger) with p5.js
// ===================================================

let frog;
let cars = [];
let particles = [];

let score = 0;
let level = 1;
let highScore = 0;
let lives = 3;
let isGameOver = false;

let grid = 50; // প্রতি গ্রিড ব্লকের সাইজ ৫০ পিক্সেল
let audioCtx;

// ===================================================
// ১. সেটআপ ফাংশন (Setup)
// ===================================================
function setup() {
  createCanvas(500, 550);
  frog = new Frog();
  resetCars();
}

function resetCars() {
  cars = [];
  // ৪টি লেনে গাড়ি সাজানো (লেভেল অনুযায়ী স্পিড বাড়ে)
  let laneY = [150, 220, 290, 360, 430];
  let speeds = [2 + level * 0.5, -(2.5 + level * 0.5), 3 + level * 0.5, -(2 + level * 0.5), 3.5 + level * 0.5];

  for (let i = 0; i < laneY.length; i++) {
    let count = floor(random(2, 4));
    for (let j = 0; j < count; j++) {
      let x = j * 180 + random(20, 60);
      cars.push(new Car(x, laneY[i], grid * 1.4, 32, speeds[i]));
    }
  }
}

// ===================================================
// ২. মূল ড্র লুপ (Draw Function)
// ===================================================
function draw() {
  background(30, 41, 59);

  // ---- ২.১. রাস্তা ও নিরাপদ জোন ব্যাকগ্রাউন্ড ----
  // টপ সেফ জোন (গন্তব্য)
  fill(34, 197, 94);
  rect(0, 60, width, 60);

  // বটম সেফ জোন (স্টার্ট পয়েন্ট)
  fill(34, 197, 94);
  rect(0, height - 60, width, 60);

  // রাস্তার রোড ড্যাশড লাইন
  stroke(255, 255, 255, 40);
  strokeWeight(2);
  for (let y = 185; y < height - 60; y += 70) {
    for (let x = 0; x < width; x += 30) {
      line(x, y, x + 15, y);
    }
  }
  noStroke();

  // ---- ২.২. HUD স্কোর ডিসপ্লে ----
  drawHUD();

  if (isGameOver) {
    drawGameOverScreen();
    return;
  }

  // ---- ২.৩. কার/গাড়ি আপডেট ও ড্র ----
  for (let i = 0; i < cars.length; i++) {
    cars[i].update();
    cars[i].show();

    // ক্র্যাশ / এক্সিডেন্ট চেক
    if (cars[i].hits(frog)) {
      lives--;
      createParticles(frog.x + frog.w / 2, frog.y + frog.h / 2, color(239, 68, 68));
      playCrashSound();

      if (lives <= 0) {
        isGameOver = true;
        playGameOverSound();
      } else {
        frog.reset();
      }
    }
  }

  // ---- ২.৪. ফ্রগ (ব্যাঙ/প্লেয়ার) আপডেট ----
  frog.show();

  // গন্তব্যে পৌঁছালে (Win / Level Up)
  if (frog.y <= 70) {
    score += 50;
    level++;
    if (score > highScore) highScore = score;

    createParticles(frog.x + frog.w / 2, frog.y + frog.h / 2, color(234, 179, 8));
    playWinSound();

    frog.reset();
    resetCars();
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
  fill(15, 23, 42);
  rect(0, 0, width, 60);

  fill(255);
  textSize(15);
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  text("🐸 SCORE: " + score + "  |  LVL: " + level, 15, 30);

  fill(255, 215, 0);
  textAlign(RIGHT, CENTER);
  text("🏆 HIGH: " + highScore, width - 15, 30);

  let hearts = "";
  for (let i = 0; i < lives; i++) hearts += "❤️ ";
  textAlign(CENTER, CENTER);
  textSize(13);
  text(hearts, width / 2, 30);
}

function drawGameOverScreen() {
  fill(15, 23, 42, 230);
  rect(0, 0, width, height);

  textAlign(CENTER, CENTER);
  textSize(38);
  textStyle(BOLD);
  fill(239, 68, 68);
  text("ACCIDENT! 💥", width / 2, height / 2 - 30);

  fill(255);
  textSize(16);
  textStyle(NORMAL);
  text("Final Score: " + score + " | Level Reached: " + level, width / 2, height / 2 + 10);

  fill(203, 213, 225);
  textSize(14);
  text("Press Space, Enter or Click to Try Again", width / 2, height / 2 + 50);
}

// ===================================================
// ৪. ইনপুট কন্ট্রোল (Move Frog Grid-by-Grid)
// ===================================================
function keyPressed() {
  initAudio();

  if (isGameOver && (keyCode === 32 || keyCode === ENTER)) {
    resetGame();
    return false;
  }

  if (!isGameOver) {
    if (keyCode === UP_ARROW || key === 'w') {
      frog.move(0, -grid);
      playJumpSound();
    } else if (keyCode === DOWN_ARROW || key === 's') {
      frog.move(0, grid);
      playJumpSound();
    } else if (keyCode === LEFT_ARROW || key === 'a') {
      frog.move(-grid, 0);
      playJumpSound();
    } else if (keyCode === RIGHT_ARROW || key === 'd') {
      frog.move(grid, 0);
      playJumpSound();
    }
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
  level = 1;
  lives = 3;
  isGameOver = false;
  particles = [];
  frog.reset();
  resetCars();
}

// ===================================================
// ৫. অবজেক্ট ক্লাসেস (Frog, Car, Particle)
// ===================================================
class Frog {
  constructor() {
    this.w = 34;
    this.h = 34;
    this.reset();
  }

  reset() {
    this.x = width / 2 - this.w / 2;
    this.y = height - 50;
  }

  move(xdir, ydir) {
    this.x += xdir;
    this.y += ydir;

    this.x = constrain(this.x, 10, width - this.w - 10);
    this.y = constrain(this.y, 65, height - 50);
  }

  show() {
    push();
    translate(this.x, this.y);

    // ফ্রগ বডি (সবুজ ব্যাঙ)
    fill(74, 222, 128);
    rect(0, 0, this.w, this.h, 8);

    // ব্যাঙের চোখ
    fill(255);
    ellipse(6, 6, 8, 8);
    ellipse(this.w - 6, 6, 8, 8);
    fill(0);
    ellipse(6, 6, 3, 3);
    ellipse(this.w - 6, 6, 3, 3);

    pop();
  }
}

class Car {
  constructor(x, y, w, h, speed) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.speed = speed;
    this.col = color(random([239, 249, 56]), random([68, 115, 189]), random([68, 22, 248]));
  }

  update() {
    this.x += this.speed;

    // স্ক্রিনের বাইরে গেলে অপর প্রান্ত থেকে বের হওয়া
    if (this.speed > 0 && this.x > width + 20) {
      this.x = -this.w - 20;
    } else if (this.speed < 0 && this.x < -this.w - 20) {
      this.x = width + 20;
    }
  }

  show() {
    fill(this.col);
    rect(this.x, this.y, this.w, this.h, 6);

    // গাড়ির গ্লাস/উইন্ডশীল্ড
    fill(255, 180);
    if (this.speed > 0) {
      rect(this.x + this.w - 14, this.y + 4, 8, this.h - 8, 2);
    } else {
      rect(this.x + 6, this.y + 4, 8, this.h - 8, 2);
    }
  }

  hits(frog) {
    // Axis-Aligned Bounding Box (AABB) Collision Detection
    return (
      frog.x < this.x + this.w &&
      frog.x + frog.w > this.x &&
      frog.y < this.y + this.h &&
      frog.y + frog.h > this.y
    );
  }
}

// ===================================================
// ৬. পার্টিকেল সিস্টেম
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
// ৭. সাউন্ড ইফেক্টস (Web Audio API)
// ===================================================
function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playJumpSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(320, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(550, audioCtx.currentTime + 0.06);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.06);
}

function playCrashSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(160, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.2);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.2);
}

function playWinSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.25);
  gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.25);
}

function playGameOverSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(280, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + 0.4);
  gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.4);
}