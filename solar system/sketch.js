// ===================================================
// p5.js সৌরজগৎ (Solar System) অ্যানিমেশন
// ===================================================

// ---- ১. গ্লোবাল ভ্যারিয়েবল (Global Variables - START) ----
let planets = [];
let stars = [];
// ---- ১. গ্লোবাল ভ্যারিয়েবল (Global Variables - END) ----


// ===================================================
// ২. সেটআপ ফাংশন (Setup Function - START)
// ===================================================
function setup() {
  createCanvas(800, 800);
  
  // ---- ব্যাকগ্রাউন্ডের তারা তৈরি (Stars Setup - START) ----
  for (let i = 0; i < 250; i++) {
    stars.push({
      x: random(-width, width),
      y: random(-height, height),
      size: random(1, 3),
      alpha: random(100, 255)
    });
  }
  // ---- ব্যাকগ্রাউন্ডের তারা তৈরি (Stars Setup - END) ----

  // ---- গ্রহসমূহের অবজেক্ট লোড (Planets Initialization - START) ----
  planets.push(new Planet("বুধ (Mercury)", 5, 60, 0.03, "#A9A9A9"));
  planets.push(new Planet("শুক্র (Venus)", 8, 95, 0.022, "#E3BB76"));
  planets.push(new Planet("পৃথিবী (Earth)", 10, 140, 0.015, "#4B9CD3", false, true));
  planets.push(new Planet("মঙ্গল (Mars)", 7, 185, 0.012, "#C1440E"));
  planets.push(new Planet("বৃহস্পতি (Jupiter)", 20, 240, 0.008, "#B07F35"));
  planets.push(new Planet("শনি (Saturn)", 16, 300, 0.005, "#E2BF7D", true, false));
  planets.push(new Planet("ইউরেনাস (Uranus)", 12, 350, 0.003, "#4B70DD"));
  planets.push(new Planet("নেপচুন (Neptune)", 11, 390, 0.002, "#274687"));
  // ---- গ্রহসমূহের অবজেক্ট লোড (Planets Initialization - END) ----
}
// ===================================================
// ২. সেটআপ ফাংশন (Setup Function - END)
// ===================================================


// ===================================================
// ৩. ড্র ফাংশন / অ্যানিমেশন লুপ (Draw Loop - START)
// ===================================================
function draw() {
  background(8, 8, 18);
  translate(width / 2, height / 2);

  // ---- ব্যাকগ্রাউন্ডের তারা আঁকা (Draw Stars - START) ----
  noStroke();
  for (let star of stars) {
    fill(255, 255, 255, star.alpha + sin(frameCount * 0.05) * 50); 
    ellipse(star.x, star.y, star.size);
  }
  // ---- ব্যাকগ্রাউন্ডের তারা আঁকা (Draw Stars - END) ----

  // ---- সূর্য রেন্ডার করা (Draw Sun - START) ----
  drawSun();
  // ---- সূর্য রেন্ডার করা (Draw Sun - END) ----

  // ---- সকল গ্রহ আপডেট ও রেন্ডার (Update & Show Planets - START) ----
  for (let planet of planets) {
    planet.update();
    planet.show();
  }
  // ---- সকল গ্রহ আপডেট ও রেন্ডার (Update & Show Planets - END) ----
}
// ===================================================
// ৩. ড্র ফাংশন / অ্যানিমেশন লুপ (Draw Loop - END)
// ===================================================


// ===================================================
// ৪. সূর্য তৈরির অবজেক্ট/ফাংশন (Sun Function - START)
// ===================================================
function drawSun() {
  push();
  noStroke();
  
  for (let r = 75; r > 35; r -= 5) {
    fill(255, 140, 0, map(r, 35, 75, 120, 0));
    ellipse(0, 0, r * 2);
  }

  fill(255, 204, 0);
  ellipse(0, 0, 70);
  
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(12);
  textStyle(BOLD);
  text("সূর্য (Sun)", 0, 0);
  pop();
}
// ===================================================
// ৪. সূর্য তৈরির অবজেক্ট/ফাংশন (Sun Function - END)
// ===================================================


// ===================================================
// ৫. গ্রহ ব্লুপ্রিন্ট / প্ল্যানেট ক্লাস (Planet Class - START)
// ===================================================
class Planet {
  constructor(name, radius, distance, speed, col, hasRing = false, hasMoon = false) {
    this.name = name;
    this.radius = radius;
    this.distance = distance;
    this.speed = speed;
    this.angle = random(TWO_PI);
    this.color = col;
    this.hasRing = hasRing;
    this.hasMoon = hasMoon;
    this.moonAngle = 0;
  }

  update() {
    this.angle += this.speed;
    if (this.hasMoon) {
      this.moonAngle += 0.05;
    }
  }

  show() {
    push();

    // ---- ৫.১. কক্ষপথ (Draw Orbit Line - START) ----
    noFill();
    stroke(255, 255, 255, 30);
    strokeWeight(1);
    ellipse(0, 0, this.distance * 2);
    // ---- ৫.১. কক্ষপথ (Draw Orbit Line - END) ----

    let x = this.distance * cos(this.angle);
    let y = this.distance * sin(this.angle);
    translate(x, y);

    // ---- ৫.২. শনির রিং (Draw Rings - START) ----
    if (this.hasRing) {
      noFill();
      stroke(226, 191, 125, 160);
      strokeWeight(3);
      ellipse(0, 0, this.radius * 3.6, this.radius * 1.4);
    }
    // ---- ৫.২. শনির রিং (Draw Rings - END) ----

    // ---- ৫.৩. মূল গ্রহ (Draw Planet Body - START) ----
    noStroke();
    fill(this.color);
    ellipse(0, 0, this.radius * 2);
    // ---- ৫.৩. মূল গ্রহ (Draw Planet Body - END) ----

    // ---- ৫.৪. পৃথিবীর চাঁদ (Draw Moon - START) ----
    if (this.hasMoon) {
      let moonDist = this.radius + 12;
      let mx = moonDist * cos(this.moonAngle);
      let my = moonDist * sin(this.moonAngle);
      
      fill(220);
      ellipse(mx, my, 4);
      
      noFill();
      stroke(255, 255, 255, 25);
      ellipse(0, 0, moonDist * 2);
    }
    // ---- ৫.৪. পৃথিবীর চাঁদ (Draw Moon - END) ----

    // ---- ৫.৫. গ্রহের নাম (Draw Label - START) ----
    noStroke();
    fill(200);
    textSize(10);
    textAlign(CENTER);
    text(this.name, 0, this.radius + 15);
    // ---- ৫.৫. গ্রহের নাম (Draw Label - END) ----

    pop();
  }
}
// ===================================================
// ৫. গ্রহ ব্লুপ্রিন্ট / প্ল্যানেট ক্লাস (Planet Class - END)
// ===================================================