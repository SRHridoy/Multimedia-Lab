// ===================================================
// Pro Flappy Bird Game with Physics & Web Audio API
// ===================================================

let bird;
let pipes = [];
let particles = [];

let score = 0;
let highScore = 0;
let isGameOver = false;

let audioCtx;

// ===================================================
// ১. সেটআপ ফাংশন (Setup)
// ===================================================
function setup() {
  createCanvas(450, 650);
  bird = new Bird();
  pipes.push(new Pipe());
}

// ===================================================
// ২. মূল ড্র লুপ (Draw Function)
// ===================================================
function draw() {
  // ব্যাকগ্রাউন্ড স্কাই (আকাশ)
  background(14, 165, 233);

  // দূর পাহাড় / সিটি অ্যানিমেশন সিলুয়েট
  fill(2, 132, 199);
  rect(0, height - 120, width, 120);

  // মাটি (Ground)
  fill(34, 197, 94);
  rect(0, height - 40, width, 40);
  fill(161, 98, 7);
  rect(0, height - 25, width, 25);

  if (isGameOver) {
    drawGameOverScreen();
    return;
  }

  // ---- ২.১. পাইপ আপডেট ও জেনারেট ----
  if (frameCount % 85 === 0) {
    pipes.push(new Pipe());
  }

  for (let i = pipes.length - 1; i >= 0; i--) {
    pipes[i].update();
    pipes[i].show();

    // স্কোর গণনা (পাইপ পার হলে)
    if (!pipes[i].passed && pipes[i].x + pipes[i].w < bird.x) {
      pipes[i].passed = true;
      score++;
      if (score > highScore) highScore = score;
      playScoreSound();
    }

    // পাখির সাথে পাইপের ধাক্কা লাগা
    if (pipes[i].hits(bird)) {
      triggerGameOver();
    }

    if (pipes[i].offscreen()) {
      pipes.splice(i, 1);
    }
  }

  // ---- ২.২. পাখি আপডেট ----
  bird.update();
  bird.show();

  // মাটিতে বা ছাদে লাগলে গেম ওভার
  if (bird.y + bird.r >= height - 40 || bird.y - bird.r <= 0) {
    triggerGameOver();
  }

  // ---- ২.৩. পার্টিকেল অ্যানিমেশন ----
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].show();
    if (particles[i].finished()) {
      particles.splice(i, 1);
    }
  }

  // ---- ২.৪. HUD স্কোর ডিসপ্লে ----
  drawHUD();
}

// ===================================================
// ৩. HUD & UI ডিসপ্লে
// ===================================================
function drawHUD() {
  fill(255);
  textSize(36);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text(score, width / 2, 60);

  textSize(13);
  fill(255, 215, 0);
  textAlign(RIGHT, CENTER);
  text("🏆 HIGH: " + highScore, width - 15, 25);
}

function drawGameOverScreen() {
  fill(15, 23, 42, 220);
  rect(0, 0, width, height);

  fill(239, 68, 68);
  textSize(38);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text("GAME OVER!", width / 2, height / 2 - 30);

  fill(255);
  textSize(18);
  textStyle(NORMAL);
  text("Score: " + score + " | High Score: " + highScore, width / 2, height / 2 + 10);

  fill(203, 213, 225);
  textSize(14);
  text("Press Space, Up Arrow or Click to Fly Again", width / 2, height / 2 + 50);
}

function triggerGameOver() {
  if (!isGameOver) {
    isGameOver = true;
    createParticles(bird.x, bird.y, color(239, 68, 68));
    playHitSound();
  }
}

// ===================================================
// ৪. ইনপুট কন্ট্রোল (Space / Up Arrow / Mouse Click)
// ===================================================
function keyPressed() {
  initAudio();
  if (isGameOver) {
    if (keyCode === 32 || keyCode === ENTER || keyCode === UP_ARROW) {
      resetGame();
    }
    return false;
  }

  if (key === ' ' || keyCode === 32 || keyCode === UP_ARROW) {
    bird.up();
    playJumpSound();
  }
  return false;
}

function mousePressed() {
  initAudio();
  if (isGameOver) {
    resetGame();
    return;
  }
  bird.up();
  playJumpSound();
}

function resetGame() {
  score = 0;
  pipes = [];
  particles = [];
  bird = new Bird();
  pipes.push(new Pipe());
  isGameOver = false;
}

// ===================================================
// ৫. অবজেক্ট ক্লাসেস (Bird, Pipe, Particle)
// ===================================================
class Bird {
  constructor() {
    this.x = 80;
    this.y = height / 2;
    this.r = 14;
    
    // ফিজিক্স ভেরিয়েবল
    this.gravity = 0.55;
    this.lift = -10.5;
    this.velocity = 0;
  }

  update() {
    this.velocity += this.gravity;
    this.velocity *= 0.95; // এয়ার রেজিস্ট্যান্স
    this.y += this.velocity;
  }

  up() {
    this.velocity = this.lift;
    createParticles(this.x - 10, this.y, color(254, 240, 138));
  }

  show() {
    push();
    translate(this.x, this.y);

    // পাখি ঘোরার অ্যানিমেশন (Velocity অনুযায়ী টিল্ট)
    let angle = map(this.velocity, -10, 10, -PI / 6, PI / 4);
    rotate(angle);

    // ডানার গতির প্রভাব
    fill(234, 179, 8); // হলুদ পাখি
    ellipse(0, 0, this.r * 2.2, this.r * 1.8);

    // ডানা
    fill(249, 115, 22);
    ellipse(-4, 2, 10, 6);

    // চোখ
    fill(255);
    ellipse(6, -4, 8, 8);
    fill(0);
    ellipse(7, -4, 3, 3);

    // ঠোঁট
    fill(239, 68, 68);
    triangle(10, -2, 17, 1, 10, 4);

    pop();
  }
}

class Pipe {
  constructor() {
    this.spacing = 145; // ওপর ও নিচের পাইপের মাঝের গ্যাপ
    this.top = random(60, height - 40 - this.spacing - 60);
    this.bottom = height - 40 - (this.top + this.spacing);
    this.x = width;
    this.w = 55;
    this.speed = 3;
    this.passed = false;
  }

  update() {
    this.x -= this.speed;
  }

  show() {
    fill(34, 197, 94); // পাইপের সবুজ রঙ
    stroke(20, 83, 45);
    strokeWeight(3);

    // ওপরের পাইপ
    rect(this.x, 0, this.w, this.top);
    rect(this.x - 4, this.top - 20, this.w + 8, 20, 3);

    // নিচের পাইপ
    rect(this.x, height - 40 - this.bottom, this.w, this.bottom);
    rect(this.x - 4, height - 40 - this.bottom, this.w + 8, 20, 3);

    noStroke();
  }

  hits(bird) {
    if (bird.y - bird.r < this.top || bird.y + bird.r > height - 40 - this.bottom) {
      if (bird.x + bird.r > this.x && bird.x - bird.r < this.x + this.w) {
        return true;
      }
    }
    return false;
  }

  offscreen() {
    return this.x < -this.w;
  }
}

// ===================================================
// ৬. পার্টিকেল সিস্টেম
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
    this.vx = random(-3, 1);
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
  osc.frequency.setValueAtTime(400, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.08);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.08);
}

function playScoreSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
  osc.frequency.exponentialRampToValueAtTime(659.25, audioCtx.currentTime + 0.1); // E5
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.1);
}

function playHitSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(220, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.2);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.2);
}