// ===================================================
// Interactive Solar System Simulation in p5.js
// ===================================================

let planets = [];
let sunRadius = 40;
let stars = [];

// ===================================================
// ১. সেটআপ ফাংশন (Setup)
// ===================================================
function setup() {
  createCanvas(800, 700);

  // ব্যাকগ্রাউন্ডের নক্ষত্র (Stars) তৈরি
  for (let i = 0; i < 200; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(1, 2.5),
      alpha: random(100, 255)
    });
  }

  // গ্রহগুলো ডিফাইন করা (নাম, ব্যাসার্ধ, দূরত্ব, গতি, রঙ, রিং আছে কিনা, চাঁদ আছে কিনা)
  // Distance, Size, Speed, Color, Name, HasRings, HasMoon
  planets.push(new Planet(55,  6,  0.035, color(180, 180, 180), "Mercury"));
  planets.push(new Planet(85,  10, 0.025, color(230, 190, 120), "Venus"));
  planets.push(new Planet(125, 12, 0.018, color(56, 189, 248),  "Earth", false, true));
  planets.push(new Planet(165, 9,  0.014, color(239, 68, 68),   "Mars"));
  planets.push(new Planet(220, 22, 0.009, color(234, 140, 60),  "Jupiter"));
  planets.push(new Planet(275, 18, 0.006, color(234, 210, 120), "Saturn", true));
  planets.push(new Planet(325, 14, 0.004, color(103, 232, 249), "Uranus"));
  planets.push(new Planet(365, 13, 0.002, color(59, 130, 246),  "Neptune"));
}

// ===================================================
// ২. মূল ড্র লুপ (Draw Function)
// ===================================================
function draw() {
  background(5, 7, 15);

  // ব্যাকগ্রাউন্ড স্টার্স আঁকা
  drawStars();

  // সেন্টার পয়েন্টে ট্রান্সলেট করা
  translate(width / 2, height / 2);

  // ---- ২.১. সূর্য (Sun) আঁকা ----
  drawSun();

  // ---- ২.২. প্রতিটি গ্রহ আপডেট ও ড্র করা ----
  for (let p of planets) {
    p.update();
    p.drawOrbit();
    p.show();
  }

  // ---- ২.৩. মাউস হোভার ইনফরমেশন (UI Text) ----
  drawUI();
}

// ===================================================
// ৩. ব্যাকগ্রাউন্ড স্টার্স ও সূর্য ড্র করা
// ===================================================
function drawStars() {
  noStroke();
  for (let s of stars) {
    fill(255, 255, 255, s.alpha * (0.8 + 0.2 * sin(frameCount * 0.05 + s.x)));
    ellipse(s.x, s.y, s.size);
  }
}

function drawSun() {
  noStroke();

  // সূর্যের গ্লো/আভা (Sun Glow Effect)
  for (let r = sunRadius * 2.5; r > sunRadius; r -= 4) {
    let alpha = map(r, sunRadius, sunRadius * 2.5, 80, 0);
    fill(251, 191, 36, alpha);
    ellipse(0, 0, r);
  }

  // সূর্য মূল বডি
  fill(253, 224, 71);
  ellipse(0, 0, sunRadius * 2);
}

function drawUI() {
  resetMatrix(); // অরিজিনাল ক্যানভাস কোঅর্ডিনেটে ফিরে আসা
  fill(255);
  textSize(18);
  textStyle(BOLD);
  textAlign(LEFT, TOP);
  text("☀️ SOLAR SYSTEM SIMULATION", 20, 20);

  textSize(12);
  textStyle(NORMAL);
  fill(148, 163, 184);
  text("Hover over any planet to see details", 20, 48);
}

// ===================================================
// ৪. প্ল্যানেট ক্লাস (Planet Object Class)
// ===================================================
class Planet {
  constructor(distance, radius, speed, col, name, hasRings = false, hasMoon = false) {
    this.distance = distance;
    this.radius = radius;
    this.speed = speed;
    this.angle = random(TWO_PI); // যেকোনো র‍্যান্ডম অ্যাঙ্গেল থেকে শুরু
    this.color = col;
    this.name = name;
    this.hasRings = hasRings;
    this.hasMoon = hasMoon;
    this.moonAngle = 0;
  }

  update() {
    this.angle += this.speed;
    if (this.hasMoon) {
      this.moonAngle += 0.08; // চাঁদের ঘোরার গতি
    }
  }

  drawOrbit() {
    noFill();
    stroke(255, 255, 255, 25);
    strokeWeight(1);
    ellipse(0, 0, this.distance * 2);
  }

  show() {
    // গ্রহের অবস্থান হিসাব করা
    let x = this.distance * cos(this.angle);
    let y = this.distance * sin(this.angle);

    push();
    translate(x, y);

    // ১. শনির রিং (Saturn Rings)
    if (this.hasRings) {
      noFill();
      stroke(234, 210, 120, 180);
      strokeWeight(3);
      ellipse(0, 0, this.radius * 3.2, this.radius * 1.2);
    }

    // ২. গ্রহের বডি
    noStroke();
    fill(this.color);
    ellipse(0, 0, this.radius * 2);

    // ৩. পৃথিবীর চাঁদ (Moon)
    if (this.hasMoon) {
      let moonDist = this.radius + 10;
      let mx = moonDist * cos(this.moonAngle);
      let my = moonDist * sin(this.moonAngle);

      fill(203, 213, 225);
      ellipse(mx, my, 4);
    }

    // ৪. মাউস দিয়ে হোভার চেক করা (Hover Text)
    let mx = mouseX - width / 2;
    let my = mouseY - height / 2;
    let d = dist(mx, my, x, y);

    if (d < this.radius + 8) {
      // হাইলাইট সার্কেল
      noFill();
      stroke(255);
      strokeWeight(1.5);
      ellipse(0, 0, this.radius * 2.6);

      // গ্রহের নাম ও তথ্য দেখানো
      fill(255);
      noStroke();
      textAlign(CENTER, BOTTOM);
      textSize(12);
      textStyle(BOLD);
      text(this.name, 0, -this.radius - 8);
    }

    pop();
  }
}