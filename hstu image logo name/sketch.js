// ===================================================
// HSTU মেইন গেট - গাড়ি, স্লাইডিং টেক্সট ও সাউন্ড অ্যানিমেশন
// ===================================================

let cars = [];
let playerX;

// স্লাইডিং টেক্সটের ভ্যারিয়েবল
let bannerText = "Hajee Mohammad Danesh Science & Technology University, Dinajpur";
let textX;
let textSpeed = 2.5;

// সাউন্ড জেনারেটর ভ্যারিয়েবল (Web Audio API)
let audioCtx;


// ===================================================
// ১. সেটআপ ফাংশন (Setup Function)
// ===================================================
function setup() {
  let canvas = createCanvas(900, 600);
  canvas.parent('game-container'); // কন্টেইনারে ক্যানভাস যুক্ত করা

  playerX = width / 2;
  textX = width;

  // ট্রাফিক গাড়ি জেনারেট করা
  for (let i = 0; i < 4; i++) {
    cars.push(new TrafficCar(random(width), random(470, 510), random(2, 5)));
  }
}


// ===================================================
// ২. অ্যানিমেশন লুপ (Draw Function)
// ===================================================
function draw() {
  // ক্যানভাস ক্লিয়ার করা
  clear();

  // ---- ২.১. রাস্তা (Road) ----
  fill(35, 35, 40, 240);
  rect(0, 450, width, 150);

  // লেনের হলুদ ড্যাশ লাইন
  stroke(255, 204, 0);
  strokeWeight(3);
  for (let x = 0; x < width; x += 40) {
    line(x, 525, x + 20, 525);
  }
  noStroke();


  // ---- ২.২. অটোমেটিক ট্রাফিক গাড়ি ----
  for (let car of cars) {
    car.update();
    car.show();
  }


  // ---- ২.৩. প্লেয়ার কন্ট্রোলড লাল গাড়ি (সাউন্ড সহ) ----
  drawPlayerCar();


  // ---- ২.৪. হেডার বার ও স্লাইডিং টেক্সট ----
  drawHeader();
}


// ===================================================
// ৩. হেডার ও স্লাইডিং টেক্সট ফাংশন
// ===================================================
function drawHeader() {
  // টপ বার ব্যাকগ্রাউন্ড
  fill(10, 15, 30, 230);
  rect(0, 0, width, 80);

  // স্লাইডিং টেক্সট
  fill(255);
  textSize(20);
  textStyle(BOLD);
  textAlign(LEFT, CENTER);
  text(bannerText, textX, 28);

  textX -= textSpeed;
  if (textX < -textWidth(bannerText)) {
    textX = width;
  }

  // ড্রাইভিং ইন্সট্রাকশন
  textSize(12);
  textStyle(NORMAL);
  fill(200, 220, 255);
  textAlign(CENTER, CENTER);
  text("🎮 গাড়ি ড্রাইভ করতে কিবোর্ডের Left (◄) এবং Right (►) অ্যারো কি চাপুন", width / 2, 60);

  // লোগোর ব্যাকগ্রাউন্ড প্যানেল
  fill(10, 15, 30);
  rect(0, 0, 80, 50);
}


// ===================================================
// ৪. প্লেয়ার গাড়ি ও সাউন্ড কন্ট্রোল
// ===================================================
function drawPlayerCar() {
  let isMoving = false;

  if (keyIsDown(LEFT_ARROW)) {
    playerX -= 6;
    isMoving = true;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    playerX += 6;
  }

  // গাড়ি ড্রাইভ করার সময় প্রতি ৫ ফ্রেম পর পর সাউন্ড প্লে হবে
  if ((keyIsDown(LEFT_ARROW) || keyIsDown(RIGHT_ARROW)) && frameCount % 5 === 0) {
    playEngineSound();
  }

  playerX = constrain(playerX, 40, width - 40);

  push();
  translate(playerX, 560);
  
  // ছায়া
  fill(0, 120);
  ellipse(0, 15, 75, 12);

  // বডি
  fill(220, 40, 40);
  rect(-35, -10, 70, 20, 5);
  fill(180, 20, 20);
  rect(-20, -22, 40, 15, 4);

  // গ্লাস
  fill(180, 220, 255);
  rect(-15, -20, 12, 10);
  rect(3, -20, 12, 10);

  // চাকা
  fill(20);
  ellipse(-20, 10, 14, 14);
  ellipse(20, 10, 14, 14);

  // হেডলাইট
  fill(255, 255, 150);
  ellipse(32, -2, 6, 8);

  pop();
}


// ===================================================
// ৫. গাড়ির ইঞ্জিনের সাউন্ড তৈরি করার ফাংশন (Web Audio API)
// ===================================================
function playEngineSound() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  let osc = audioCtx.createOscillator();
  let gain = audioCtx.createGain();

  // সাউন্ডের ধরণ (গাড়ির ইঞ্জিনের মতো সাউন্ড)
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(110 + random(-10, 25), audioCtx.currentTime); // ডায়নামিক পিচ

  // ভলিউম কন্ট্রোল
  gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.1);
}


// ===================================================
// ৬. ট্রাফিক কার ক্লাস
// ===================================================
class TrafficCar {
  constructor(x, y, speed) {
    this.x = x;
    this.y = y;
    this.speed = speed;
    this.col = color(random(50, 200), random(50, 200), random(150, 255));
  }

  update() {
    this.x += this.speed;
    if (this.x > width + 60) {
      this.x = -60;
      this.y = random(470, 500);
      this.speed = random(2, 5);
    }
  }

  show() {
    push();
    translate(this.x, this.y);

    fill(this.col);
    rect(-25, -8, 50, 16, 4);
    fill(40);
    rect(-12, -15, 24, 10, 2);

    fill(10);
    ellipse(-14, 8, 10, 10);
    ellipse(14, 8, 10, 10);

    pop();
  }
}