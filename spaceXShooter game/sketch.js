// ===================================================
// Pro SpaceX Shooter with Lives, Levels & Power-Ups
// ===================================================

let ship;
let lasers = [];
let enemies = [];
let particles = [];
let powerups = [];
let stars = [];

let score = 0;
let highScore = 0;
let level = 1;
let lives = 3;
let isGameOver = false;

let weaponLevel = 1; // 1: Single, 2: Double, 3: Triple Shot
let audioCtx;

// ===================================================
// ১. সেটআপ ফাংশন (Setup)
// ===================================================
function setup() {
  createCanvas(600, 700);
  ship = new Spaceship();

  // ব্যাকগ্রাউন্ডের নক্ষত্র (Stars)
  for (let i = 0; i < 100; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(1, 3),
      speed: random(0.5, 3)
    });
  }
}

// ===================================================
// ২. মূল ড্র লুপ (Draw Function)
// ===================================================
function draw() {
  background(10, 14, 26);

  // ---- ২.১. স্টার ফিল্ড অ্যানিমেশন ----
  fill(255, 255, 255, 180);
  noStroke();
  for (let star of stars) {
    ellipse(star.x, star.y, star.size);
    star.y += star.speed + (level * 0.2);
    if (star.y > height) star.y = 0;
  }

  // ---- ২.২. প্রফেশনাল HUD (স্কোর, লেভেল ও লাইফ) ----
  drawHUD();

  if (isGameOver) {
    drawGameOverScreen();
    return;
  }

  // ---- ২.৩. স্পেসশিপ আপডেট ----
  ship.update();
  ship.show();

  // স্পেসবার চেপে ধরে রাখলে অটোমেটিক গুলি বের হবে
  if (keyIsDown(32) && frameCount % 8 === 0) {
    fireLasers();
  }

  // ---- ২.৪. লেজার লজিক ----
  for (let i = lasers.length - 1; i >= 0; i--) {
    lasers[i].update();
    lasers[i].show();

    if (lasers[i].offscreen()) {
      lasers.splice(i, 1);
      continue;
    }

    // শত্রুর সাথে ধাক্কা লাগা
    for (let j = enemies.length - 1; j >= 0; j--) {
      if (lasers[i] && lasers[i].hits(enemies[j])) {
        // এক্সপ্লোশন পার্টিকেল তৈরি
        createExplosion(enemies[j].x, enemies[j].y, enemies[j].col);
        playExplosionSound();

        // পাওয়ার-আপ ড্রপ করার চান্স (15% চান্স)
        if (random(1) < 0.15) {
          powerups.push(new PowerUp(enemies[j].x, enemies[j].y));
        }

        score += 10;
        if (score > highScore) highScore = score;

        // লেভেল আপ লজিক (প্রতি ১০০ স্কোরে)
        let newLevel = floor(score / 100) + 1;
        if (newLevel > level) {
          level = newLevel;
          playPowerUpSound();
        }

        enemies.splice(j, 1);
        lasers.splice(i, 1);
        break;
      }
    }
  }

  // ---- ২.৫. পাওয়ার-আপ লজিক ----
  for (let i = powerups.length - 1; i >= 0; i--) {
    powerups[i].update();
    powerups[i].show();

    if (powerups[i].hits(ship)) {
      weaponLevel = min(weaponLevel + 1, 3); // অস্ত্র আপগ্রেড
      playPowerUpSound();
      powerups.splice(i, 1);
    } else if (powerups[i].offscreen()) {
      powerups.splice(i, 1);
    }
  }

  // ---- ২.৬. শত্রু জেনারেট ও আপডেট ----
  let spawnRate = max(15, 45 - level * 3);
  if (frameCount % floor(spawnRate) === 0) {
    enemies.push(new Enemy());
  }

  for (let i = enemies.length - 1; i >= 0; i--) {
    enemies[i].update();
    enemies[i].show();

    // শিপের সাথে ধাক্কা লাগা
    if (enemies[i].hitsPlayer(ship)) {
      createExplosion(ship.x, ship.y, color(255, 100, 0));
      enemies.splice(i, 1);
      lives--;
      playHitSound();

      if (lives <= 0) {
        isGameOver = true;
        playGameOverSound();
      }
    } else if (enemies[i].y > height) {
      enemies.splice(i, 1);
      lives--;
      if (lives <= 0) {
        isGameOver = true;
        playGameOverSound();
      }
    }
  }

  // ---- ২.৭. এক্সপ্লোশন পার্টিকেল আপডেট ----
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].show();
    if (particles[i].finished()) {
      particles.splice(i, 1);
    }
  }
}

// ===================================================
// ৩. লেজার ফায়ার করার লজিক (Single, Double, Triple)
// ===================================================
function fireLasers() {
  initAudio();
  playShootSound();

  if (weaponLevel === 1) {
    lasers.push(new Laser(ship.x, ship.y - 20, 0));
  } else if (weaponLevel === 2) {
    lasers.push(new Laser(ship.x - 12, ship.y - 15, 0));
    lasers.push(new Laser(ship.x + 12, ship.y - 15, 0));
  } else if (weaponLevel === 3) {
    lasers.push(new Laser(ship.x, ship.y - 20, 0));
    lasers.push(new Laser(ship.x - 10, ship.y - 15, -1.5)); // Left Angle
    lasers.push(new Laser(ship.x + 10, ship.y - 15, 1.5));  // Right Angle
  }
}

// ===================================================
// ৪. HUD ও UI ডিসপ্লে
// ===================================================
function drawHUD() {
  fill(15, 23, 42, 230);
  rect(0, 0, width, 55);

  // স্কোর
  fill(255);
  textSize(15);
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  text("🚀 SCORE: " + score, 15, 20);

  // লেভেল
  fill(56, 189, 248);
  text("⭐ LEVEL: " + level, 160, 20);

  // হাই স্কোর
  fill(255, 215, 0);
  textAlign(RIGHT, CENTER);
  text("🏆 HIGH: " + highScore, width - 15, 20);

  // লাইফ (❤️)
  let hearts = "";
  for (let i = 0; i < lives; i++) hearts += "❤️ ";
  textAlign(LEFT, CENTER);
  textSize(14);
  text("LIVES: " + hearts, 15, 42);

  // ওয়েপন লেভেল
  fill(34, 197, 94);
  textAlign(RIGHT, CENTER);
  text("GUN: LVL " + weaponLevel, width - 15, 42);
}

function drawGameOverScreen() {
  fill(239, 68, 68);
  textSize(38);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text("MISSION FAILED!", width / 2, height / 2 - 20);

  fill(203, 213, 225);
  textSize(16);
  textStyle(NORMAL);
  text("Final Score: " + score + " | Reached Level: " + level, width / 2, height / 2 + 20);
  text("Press Space or Enter to Play Again", width / 2, height / 2 + 50);
}

// ===================================================
// ৫. কিবোর্ড ইনপুট ও গেম রিস্টার্ট
// ===================================================
function keyPressed() {
  initAudio();

  if (isGameOver) {
    if (keyCode === 32 || keyCode === ENTER) {
      resetGame();
    }
    return false;
  }

  if (key === ' ' || keyCode === 32) {
    fireLasers();
  }
  return false;
}

function resetGame() {
  score = 0;
  level = 1;
  lives = 3;
  weaponLevel = 1;
  enemies = [];
  lasers = [];
  powerups = [];
  particles = [];
  ship = new Spaceship();
  isGameOver = false;
}

// ===================================================
// ৬. অবজেক্ট ক্লাসেস (Ship, Laser, Enemy, PowerUp)
// ===================================================
class Spaceship {
  constructor() {
    this.x = width / 2;
    this.y = height - 60;
    this.speed = 8;
    this.size = 30;
  }

  update() {
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) this.x -= this.speed;
    if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) this.x += this.speed;
    this.x = constrain(this.x, this.size, width - this.size);
  }

  show() {
    push();
    translate(this.x, this.y);

    // থ্রাস্টার ফায়ার অ্যানিমেশন
    fill(255, random(100, 200), 0);
    triangle(-6, 15, 6, 15, 0, 25 + random(2, 8));

    // বডি
    fill(240);
    triangle(-18, 15, 18, 15, 0, -25);

    // উইংস
    fill(56, 189, 248);
    triangle(-18, 15, -28, 20, -12, 0);
    triangle(18, 15, 28, 20, 12, 0);

    // ককপিট
    fill(15, 23, 42);
    ellipse(0, -5, 10, 14);
    pop();
  }
}

class Laser {
  constructor(x, y, vx) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.speed = 12;
  }

  update() {
    this.y -= this.speed;
    this.x += this.vx;
  }

  show() {
    stroke(56, 189, 248);
    strokeWeight(4);
    line(this.x, this.y, this.x + this.vx * 2, this.y - 12);
    noStroke();
  }

  offscreen() { return this.y < 0; }

  hits(enemy) {
    let d = dist(this.x, this.y, enemy.x, enemy.y);
    return d < enemy.r + 5;
  }
}

class Enemy {
  constructor() {
    this.x = random(30, width - 30);
    this.y = -20;
    this.r = random(16, 26);
    this.speed = random(2, 4) + (level * 0.4); // লেভেল বাড়লে স্পিড বাড়ে
    this.col = color(random(220, 255), random(50, 100), random(50, 120));
  }

  update() { this.y += this.speed; }

  show() {
    fill(this.col);
    ellipse(this.x, this.y, this.r * 2);
    fill(0, 50);
    ellipse(this.x - 4, this.y - 4, this.r * 0.7);
  }

  hitsPlayer(player) {
    let d = dist(this.x, this.y, player.x, player.y);
    return d < this.r + player.size / 2;
  }
}

class PowerUp {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.r = 12;
    this.speed = 2.5;
  }

  update() { this.y += this.speed; }

  show() {
    fill(34, 197, 94);
    ellipse(this.x, this.y, this.r * 2);
    fill(255);
    textSize(11);
    textAlign(CENTER, CENTER);
    text("P", this.x, this.y);
  }

  hits(player) {
    let d = dist(this.x, this.y, player.x, player.y);
    return d < this.r + player.size / 2;
  }

  offscreen() { return this.y > height; }
}

// ===================================================
// ৭. এক্সপ্লোশন পার্টিকেল ক্লাস (Explosion Particles)
// ===================================================
function createExplosion(x, y, col) {
  for (let i = 0; i < 15; i++) {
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
    this.alpha -= 10;
  }

  show() {
    noStroke();
    fill(red(this.col), green(this.col), blue(this.col), this.alpha);
    ellipse(this.x, this.y, 5);
  }

  finished() { return this.alpha < 0; }
}

// ===================================================
// ৮. সাউন্ড ইফেক্টস (Web Audio API)
// ===================================================
function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playShootSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(800, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.07);
  gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.07);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.07);
}

function playExplosionSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(220, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.12);
  gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.12);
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

function playHitSound() {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(120, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + 0.2);
  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.2);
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