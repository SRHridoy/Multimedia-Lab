// ===================================================
// Pro Dino Runner Game with Jump Physics & Web Audio API
// ===================================================

let dino;
let cacti = [];
let particles = [];

let score = 0;
let highScore = 0;
let speed = 7;
let groundY = 380;
let isGameOver = false;

let audioCtx;

// ===================================================
// ১. সেটআপ ফাংশন (Setup)
// ===================================================
function setup() {
  createCanvas(600, 480);
  dino = new Dino();
}

// ===================================================
// ২. মূল ড্র লুপ (Draw Function)
// ===================================================
function draw() {
  background(15, 23, 42);

  // ---- ২.১. অ্যানিমেটেড মাটি (Ground Line) ----
  stroke(108, 117, 125);
  strokeWeight(3);
  line(0, groundY, width, groundY);
  noStroke();

  // মাটির নিচের অংশ
  fill(30, 41, 59);
  rect(0, groundY + 1.5, width, height - groundY);

  // ---- ২.২. HUD স্কোর ডিসপ্লে ----
  drawHUD();

  if (isGameOver) {
    drawGameOverScreen();
    return;
  }

  // ---- ২.৩. স্কোর ও স্পিড বৃদ্ধি ----
  score += 1;
  if (score > highScore) highScore = score;
  speed = 7 + floor(score / 300) * 0.8; // সময়ের সাথে স্পিড বাড়ে

  // ---- ২.৪. ডাইনো আপডেট ----
  dino.update();
  dino.show();

  // ---- ২.৫. ক্যাফটাস / বাধা (Cactus Spawning) ----
  if (frameCount % max(35, floor(80 - speed * 2)) === 0 && random(1) > 0.3) {
    cacti.push(new Cactus());
  }

  for (let i = cacti.length - 1; i >= 0; i--) {
    cacti[i].update();
    cacti[i].show();

    // ধাক্কা লাগার চেক
    if (cacti[i].hits(dino)) {
      isGameOver = true;
      createParticles(dino.x + dino.w / 2, dino.y + dino.h / 2, color(239, 68, 68));
      playHitSound();
    }

    if (cacti[i].offscreen()) {
      cacti.splice(i, 1);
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
  fill(15, 23, 42);
  rect(0, 0, width, 55);

  fill(255);
  textSize(16);
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  text("🦖 SCORE: " + score, 20, 25);

  fill(255, 215, 0);
  textAlign(RIGHT, CENTER);
  text("🏆 HIGH: " + highScore, width - 20, 25);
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
  text("Distance Travelled: " + score + " m", width / 2, height / 2 + 20);

  fill(203, 213, 225);
  textSize(14);
  text("Press Space, Up Arrow or Click to Run Again", width / 2, height / 2 + 55);
}

// ===================================================
// ৪. ইনপুট কন্ট্রোল (Jump Logic)
// ===================================================
function keyPressed() {
  initAudio();

  if (isGameOver) {
    if (keyCode === 32 || keyCode === ENTER || keyCode === UP_ARROW) resetGame();
    return false;
  }

  if (key === ' ' || keyCode === 32 || keyCode === UP_ARROW || key === 'w') {
    if (dino.jump()) {
      playJumpSound();
    }
  }
  return false;
}

function mousePressed() {
  initAudio();
  if (isGameOver) {
    resetGame();
    return;
  }
  if (dino.jump()) {
    playJumpSound();
  }
}

function resetGame() {
  score = 0;
  speed = 7;
  cacti = [];
  particles = [];
  dino = new Dino();
  isGameOver = false;
}

// ===================================================
// ৫. অবজেক্ট ক্লাসেস (Dino, Cactus, Particle)
// ===================================================
class Dino {
  constructor() {
    this.w = 34;
    this.h = 48;
    this.x = 60;
    this.y = groundY - this.h;
    
    // ফিজিক্স
    this.vy = 0;
    this.gravity = 0.85;
    this.jumpForce = -14;
    this.isGrounded = true;
  }

  jump() {
    if (this.isGrounded) {
      this.vy = this.jumpForce;
      this.isGrounded = false;
      createParticles(this.x + this.w / 2, groundY, color(203, 213, 225));
      return true;
    }
    return false;
  }

  update() {
    this.vy += this.gravity;
    this.y += this.vy;

    // মাটিতে ল্যান্ড করার লজিক
    if (this.y >= groundY - this.h) {
      this.y = groundY - this.h;
      this.vy = 0;
      this.isGrounded = true;
    }
  }

  show() {
    push();
    translate(this.x, this.y);

    // ডাইনো বডি (সবুজ টি-রেক্স)
    fill(34, 197, 94);
    rect(0, 0, this.w, this.h, 6);

    // চোখ
    fill(255);
    ellipse(this.w - 8, 10, 8, 8);
    fill(0);
    ellipse(this.w - 6, 10, 3, 3);

    // পা (অ্যানিমেশন ইফেক্ট)
    fill(22, 101, 52);
    if (this.isGrounded && frameCount % 6 < 3) {
      rect(4, this.h, 6, 8, 2);
      rect(18, this.h, 6, 4, 2);
    } else if (this.isGrounded) {
      rect(4, this.h, 6, 4, 2);
      rect(18, this.h, 6, 8, 2);
    } else {
      rect(4, this.h, 6, 6, 2);
      rect(18, this.h, 6, 6, 2);
    }

    pop();
  }
}

class Cactus {
  constructor() {
    this.w = random(20, 32);
    this.h = random(35, 52);
    this.x = width;
    this.y = groundY - this.h;
  }

  update() {
    this.x -= speed;
  }

  show() {
    fill(239, 68, 68); // লাল রঙ কাঁটাগাছ
    rect(this.x, this.y, this.w, this.h, 4);

    // কাটাগাছের ডালপালা
    rect(this.x - 4, this.y + 12, 6, 12, 2);
    rect(this.x + this.w - 2, this.y + 8, 6, 12, 2);
  }

  hits(dino) {
    // Axis-Aligned Bounding Box (AABB) Collision Detection
    return (
      dino.x < this.x + this.w &&
      dino.x + dino.w > this.x &&
      dino.y < this.y + this.h &&
      dino.y + dino.h > this.y
    );
  }

  offscreen() {
    return this.x < -this.w;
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
    this.vy = random(-3, 1);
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
  osc.frequency.setValueAtTime(300, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(700, audioCtx.currentTime + 0.08);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.08);
}

function playHitSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(180, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.25);
  gain.gain.setValueAtTime(0.18, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.25);
}