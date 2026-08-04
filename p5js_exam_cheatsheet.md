# p5.js Exam Cheatsheet — Full Reference + Games + Solar System

> Offline exam er jonno prepare kora. Sob code copy-paste করে চালানো যাবে (p5.js editor / local HTML file এ)।
> প্রতিটা code এ detailed comment দেওয়া আছে যাতে exam hall এ বসে দেখে দেখে বুঝে explain করতে পারো।

---

## 0. HTML Setup (Local এ চালানোর জন্য, যদি p5.js editor না থাকে)

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>p5.js Sketch</title>
  <!-- p5.js library ke local file হিসেবেও রাখা যায় যদি net না থাকে -->
  <script src="p5.min.js"></script>
  <style> body { margin: 0; padding: 0; overflow: hidden; } </style>
</head>
<body>
  <script src="sketch.js"></script>
</body>
</html>
```
`sketch.js` ফাইলে নিচের যেকোনো code বসিয়ে চালানো যাবে। p5.js editor (offline installed version) থাকলে শুধু code পেস্ট করলেই হবে।

---

## 1. BASIC STRUCTURE — সব sketch এর মূল কাঠামো

```javascript
// setup() শুধু ১ বার চলে — program শুরুতে (canvas বানানো, initial value সেট করা)
function setup() {
  createCanvas(600, 400); // canvas এর width=600, height=400
}

// draw() বার বার চলে (default এ প্রতি সেকেন্ডে ৬০ বার) — animation/game loop এখানে হয়
function draw() {
  background(220); // প্রতিবার background রিফ্রেশ করে (নাহলে আগের drawing থেকে যাবে - trail effect)
}
```

**মনে রাখার জিনিস:**
- `setup()` = একবার চলে (initialization)
- `draw()` = loop চলে (animation)
- `background()` না দিলে সব drawing জমতে থাকবে (trail effect — মাঝে মাঝে ইচ্ছাকৃতভাবে এটা ব্যবহার করা হয়)

---

## 2. SHAPES — সব shape function এর তালিকা

```javascript
function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(240);

  // ---- 2D Primitive Shapes ----
  point(50, 50);                     // একটা বিন্দু (x, y)
  line(50, 80, 150, 80);             // রেখা (x1,y1, x2,y2)
  rect(50, 100, 100, 60);            // আয়তক্ষেত্র (x, y, width, height)
  rect(200, 100, 100, 60, 15);       // rounded rectangle (radius 15)
  square(50, 200, 60);               // বর্গক্ষেত্র (x, y, side)
  ellipse(350, 130, 80, 80);         // উপবৃত্ত/বৃত্ত (x, y, width, height)
  circle(350, 220, 80);              // বৃত্ত (x, y, diameter) — ellipse এর shortcut
  triangle(450, 100, 420, 160, 480, 160); // ত্রিভুজ (x1,y1, x2,y2, x3,y3)
  quad(500, 100, 550, 100, 550, 150, 500, 170); // চতুর্ভুজ (৪ পয়েন্ট)
  arc(150, 300, 80, 80, 0, PI);      // arc (x,y,w,h, startAngle, stopAngle)

  // ---- Freeform shape (custom polygon) ----
  beginShape();
    vertex(300, 250);
    vertex(340, 280);
    vertex(320, 330);
    vertex(280, 330);
    vertex(260, 280);
  endShape(CLOSE); // CLOSE দিলে শেষ পয়েন্ট থেকে প্রথম পয়েন্ট এ লাইন এসে বন্ধ হয়ে যাবে
}
```

---

## 3. COLOR & STYLE

```javascript
function draw() {
  background(30, 30, 60);      // RGB background (r, g, b)

  fill(255, 0, 0);              // shape এর ভেতরের রঙ (fill color) - red
  stroke(255, 255, 0);          // বর্ডার/আউটলাইন এর রঙ - yellow
  strokeWeight(4);              // বর্ডার কত মোটা হবে (pixel এ)
  rect(50, 50, 100, 100);

  noStroke();                   // বর্ডার বন্ধ করে দেয়
  fill(0, 255, 0, 150);         // ৪র্থ value = alpha (transparency), 0-255
  ellipse(250, 100, 100, 100);

  noFill();                     // ভেতরে রঙ থাকবে না, শুধু আউটলাইন দেখাবে
  stroke(255);
  rect(400, 50, 100, 100);

  // Color mode change (default RGB 0-255, চাইলে HSB ও করা যায়)
  colorMode(HSB, 360, 100, 100);
  fill(200, 80, 90); // Hue, Saturation, Brightness
  ellipse(400, 250, 80, 80);
  colorMode(RGB, 255); // আবার RGB এ ফেরত

  // color variable বানিয়ে ব্যবহার
  let myColor = color(100, 200, 250);
  fill(myColor);
  rect(500, 200, 80, 80);
}
```

---

## 4. VARIABLES & ANIMATION (movement এর মূল কৌশল)

```javascript
let x = 0;         // বলের x position — global variable, draw() এর বাইরে ঘোষণা করলে value ধরে রাখে
let speed = 3;      // প্রতি frame এ কতটুকু নড়বে

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(220);

  ellipse(x, 200, 50, 50); // বল আঁকা হচ্ছে বর্তমান x position এ
  x = x + speed;           // প্রতি frame এ x বাড়ছে => বল ডানে যাচ্ছে

  // canvas এর edge এ পৌঁছালে দিক পরিবর্তন (bounce)
  if (x > width || x < 0) {
    speed = speed * -1;    // দিক উল্টে যাচ্ছে
  }
}
```

**Concept:** animation মানে হলো প্রতি frame এ একটা variable এর value change করে সেই value দিয়ে shape আঁকা।

---

## 5. MOUSE & KEYBOARD INTERACTION

```javascript
function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(220);

  // mouseX, mouseY - বিল্ট-ইন variable, মাউস এর বর্তমান position দেয়
  fill(0, 150, 255);
  ellipse(mouseX, mouseY, 40, 40);

  // মাউস চাপা আছে কিনা চেক করা
  if (mouseIsPressed) {
    fill(255, 0, 0);
    circle(mouseX, mouseY, 60);
  }
}

// মাউস ক্লিক করলে একবার call হয়
function mousePressed() {
  console.log("Mouse clicked at", mouseX, mouseY);
}

// কীবোর্ড এর কোনো কী চাপলে একবার call হয়
function keyPressed() {
  if (key === ' ') { // spacebar চাপলে
    console.log("Jump!");
  }
  if (keyCode === UP_ARROW) {
    console.log("Up arrow pressed");
  }
}
```

---

## 6. OOP PATTERN — Class দিয়ে object বানানো (খুবই দরকারি, প্রায় সব game এ লাগে)

```javascript
// একটা "Ball" নামের class - প্রতিটা বলের নিজের x, y, speed থাকবে
class Ball {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.r = 20;                       // radius
    this.speedX = random(-3, 3);       // random দিক ও গতি
    this.speedY = random(-3, 3);
    this.col = color(random(255), random(255), random(255));
  }

  // প্রতি frame এ position update
  move() {
    this.x += this.speedX;
    this.y += this.speedY;

    // দেয়ালে ধাক্কা লাগলে বাউন্স করবে
    if (this.x < 0 || this.x > width) this.speedX *= -1;
    if (this.y < 0 || this.y > height) this.speedY *= -1;
  }

  // বল আঁকা
  display() {
    fill(this.col);
    noStroke();
    circle(this.x, this.y, this.r * 2);
  }
}

let myBall;

function setup() {
  createCanvas(600, 400);
  myBall = new Ball(300, 200); // object তৈরি
}

function draw() {
  background(230);
  myBall.move();
  myBall.display();
}
```

---

## 7. ARRAY OF OBJECTS — একসাথে অনেকগুলো object (particles, enemies ইত্যাদি)

```javascript
class Ball {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.r = random(10, 30);
    this.speedY = random(1, 4);
  }
  move() {
    this.y += this.speedY;
    if (this.y > height) this.y = 0; // নিচে গেলে আবার উপর থেকে শুরু
  }
  display() {
    fill(100, 150, 255);
    noStroke();
    circle(this.x, this.y, this.r);
  }
}

let balls = []; // খালি array

function setup() {
  createCanvas(600, 400);
  for (let i = 0; i < 30; i++) {
    balls.push(new Ball()); // ৩০টা বল array তে যোগ করা হচ্ছে
  }
}

function draw() {
  background(20);
  for (let b of balls) {   // প্রতিটা বল এর জন্য
    b.move();
    b.display();
  }
}
```

---

## 8. COLLISION DETECTION (খুবই দরকারি — game এ লাগবেই)

```javascript
// দুইটা বৃত্তের মধ্যে collision (circle-circle collision)
function circleCollision(x1, y1, r1, x2, y2, r2) {
  let d = dist(x1, y1, x2, y2); // dist() = দুই পয়েন্টের মধ্যে দূরত্ব বের করে
  return d < r1 + r2;           // দূরত্ব দুই radius এর যোগফলের চেয়ে কম হলে collision হয়েছে
}

// দুইটা rectangle এর মধ্যে collision (AABB collision - Axis Aligned Bounding Box)
function rectCollision(x1, y1, w1, h1, x2, y2, w2, h2) {
  return (x1 < x2 + w2 && x1 + w1 > x2 &&
          y1 < y2 + h2 && y1 + h1 > y2);
}

// point rectangle এর ভেতরে আছে কিনা (mouse click / bullet check এ কাজে লাগে)
function pointInRect(px, py, rx, ry, rw, rh) {
  return (px > rx && px < rx + rw && py > ry && py < ry + rh);
}
```

---

## 9. USEFUL BUILT-IN FUNCTIONS — Quick Reference Table

| Function | কাজ |
|---|---|
| `random(min, max)` | min থেকে max এর মধ্যে random number |
| `random(array)` | array থেকে random element |
| `dist(x1,y1,x2,y2)` | দুই পয়েন্টের দূরত্ব |
| `map(val, start1, stop1, start2, stop2)` | এক range থেকে আরেক range এ value convert করা |
| `constrain(val, min, max)` | value কে একটা range এর ভেতরে আটকে রাখা |
| `lerp(start, stop, amt)` | দুই value এর মাঝে smooth interpolation |
| `frameCount` | কতগুলো frame draw হয়েছে (counter হিসেবে ব্যবহার করা যায়) |
| `millis()` | sketch শুরু হওয়ার পর কত মিলিসেকেন্ড হয়েছে |
| `width`, `height` | canvas এর width, height |
| `push()` / `pop()` | drawing style/transform সংরক্ষণ করে রাখা এবং ফিরিয়ে আনা |
| `translate(x,y)` | (0,0) origin কে সরিয়ে নেওয়া |
| `rotate(angle)` | rotate করা (radian এ, বা `angleMode(DEGREES)` দিলে degree তে) |
| `scale(s)` | বড়/ছোট করা |
| `text(str, x, y)` | লেখা প্রদর্শন করা |
| `textSize(n)` | লেখার সাইজ |
| `noLoop()` / `loop()` | draw() বন্ধ/চালু করা |
| `frameRate(n)` | FPS সেট করা |

```javascript
// push/pop + translate/rotate এর উদাহরণ
function draw() {
  background(220);
  push();                 // বর্তমান অবস্থা save
    translate(300, 200);  // origin সরিয়ে center এ আনা
    rotate(frameCount * 0.02); // ঘুরানো
    rectMode(CENTER);
    rect(0, 0, 100, 50);
  pop();                  // আগের অবস্থা ফিরিয়ে আনা
}
```

---

## 10. SOLAR SYSTEM (সৌরজগৎ) — Full Working Code

```javascript
// ============================================
// SOLAR SYSTEM SIMULATION
// প্রতিটা গ্রহ সূর্যকে কেন্দ্র করে ঘুরবে, নিজের কক্ষপথ (orbit) এ
// ============================================

let planets = [];   // সব planet রাখার array
let angle = 0;       // rotation control করার জন্য (আসলে প্রতিটা planet এর নিজের angle থাকবে নিচে)

// Planet class — প্রতিটা গ্রহের properties: distance from sun, size, speed, color
class Planet {
  constructor(distance, size, speed, col, name) {
    this.distance = distance;  // সূর্য থেকে দূরত্ব (orbit radius)
    this.size = size;          // গ্রহের আকার
    this.speed = speed;        // ঘোরার গতি
    this.angle = random(TWO_PI); // শুরুর random angle (সবাই একসাথে এক জায়গা থেকে শুরু না করার জন্য)
    this.col = col;
    this.name = name;
  }

  update() {
    this.angle += this.speed; // প্রতি frame এ angle বাড়বে => গ্রহ কক্ষপথে এগিয়ে যাবে
  }

  display() {
    push();
    translate(width / 2, height / 2); // (0,0) কে canvas এর center এ, মানে সূর্যের position এ নিয়ে যাওয়া

    // কক্ষপথ (orbit path) - হালকা রেখা দিয়ে দেখানো
    noFill();
    stroke(255, 60);
    strokeWeight(1);
    ellipse(0, 0, this.distance * 2, this.distance * 2);

    // গ্রহের বর্তমান position বের করা (trigonometry: x = r*cos(angle), y = r*sin(angle))
    let x = this.distance * cos(this.angle);
    let y = this.distance * sin(this.angle);

    fill(this.col);
    noStroke();
    circle(x, y, this.size);

    // গ্রহের নাম লেখা
    fill(255);
    textSize(10);
    textAlign(CENTER);
    text(this.name, x, y - this.size / 2 - 5);

    pop();
  }
}

function setup() {
  createCanvas(700, 700);
  angleMode(RADIANS);

  // প্রতিটা গ্রহ যোগ করা হচ্ছে: (distance, size, speed, color, name)
  planets.push(new Planet(60,  8,  0.04, color(200, 200, 200), "Mercury"));
  planets.push(new Planet(90,  12, 0.030, color(255, 200, 100), "Venus"));
  planets.push(new Planet(130, 14, 0.025, color(80, 150, 255),  "Earth"));
  planets.push(new Planet(170, 10, 0.020, color(255, 100, 60),  "Mars"));
  planets.push(new Planet(230, 30, 0.012, color(255, 180, 120), "Jupiter"));
  planets.push(new Planet(300, 25, 0.009, color(230, 200, 150), "Saturn"));
  planets.push(new Planet(360, 20, 0.006, color(150, 220, 255), "Uranus"));
  planets.push(new Planet(410, 18, 0.004, color(100, 150, 255), "Neptune"));
}

function draw() {
  background(5, 5, 20); // মহাকাশের মত কালচে background

  // ব্যাকগ্রাউন্ডে কিছু random তারা (star) আঁকা
  randomSeed(42); // একই random pattern প্রতি frame এ রাখার জন্য (নাহলে তারা মিটমিট করবে)
  fill(255);
  noStroke();
  for (let i = 0; i < 100; i++) {
    circle(random(width), random(height), 1.5);
  }

  // সূর্য আঁকা (center এ)
  push();
  translate(width / 2, height / 2);
  fill(255, 200, 0);
  noStroke();
  circle(0, 0, 40);
  pop();

  // প্রতিটা গ্রহ update ও display
  for (let p of planets) {
    p.update();
    p.display();
  }
}
```

**Explain করার সময় বলতে হবে:**
- প্রতিটা planet এর একটা `distance` (orbit radius), `speed` (angular speed), আর `angle` আছে
- `x = distance * cos(angle)`, `y = distance * sin(angle)` — এই trigonometry দিয়ে বৃত্তাকার পথে ঘুরানো হয়
- `translate(width/2, height/2)` দিয়ে center কে সূর্যের জায়গায় নেওয়া হয়েছে, তাই সব হিসাব (0,0) থেকে

---

## 11. GAME #1 — SNAKE GAME (সাপ খেলা)

```javascript
// ============================================
// SNAKE GAME
// Arrow key দিয়ে সাপ নিয়ন্ত্রণ, খাবার খেলে লম্বা হবে, নিজের শরীরে/দেয়ালে ধাক্কা খেলে গেম ওভার
// ============================================

let scl = 20;              // grid এর প্রতিটা block এর সাইজ (scale)
let cols, rows;
let snake;                 // সাপ (array of positions)
let food;                  // খাবারের position
let dir;                   // সাপের বর্তমান দিক (direction vector)
let gameOver = false;

function setup() {
  createCanvas(600, 600);
  cols = width / scl;
  rows = height / scl;

  snake = [createVector(5, 5)]; // সাপ শুরুতে ১ ব্লক লম্বা, position (5,5)
  dir = createVector(1, 0);      // শুরুতে ডানে যাচ্ছে
  placeFood();

  frameRate(10); // সাপের গতি কন্ট্রোল - কম হলে সাপ স্লো
}

function placeFood() {
  food = createVector(floor(random(cols)), floor(random(rows)));
}

function draw() {
  background(20);

  if (gameOver) {
    fill(255, 0, 0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("GAME OVER - Press R to Restart", width / 2, height / 2);
    return; // এখানেই থেমে যাবে, নিচের কোড আর চলবে না
  }

  moveSnake();
  checkFoodCollision();
  checkSelfCollision();

  // খাবার আঁকা
  fill(255, 0, 0);
  noStroke();
  rect(food.x * scl, food.y * scl, scl, scl);

  // সাপ আঁকা - প্রতিটা segment একটা করে block
  fill(0, 255, 0);
  for (let part of snake) {
    rect(part.x * scl, part.y * scl, scl, scl);
  }
}

function moveSnake() {
  // মাথার নতুন position বের করা (আগের মাথা + direction)
  let head = snake[snake.length - 1].copy();
  head.add(dir);

  // দেয়ালে ধাক্কা লাগলে wrap around (উল্টো পাশ দিয়ে বের হবে)
  head.x = (head.x + cols) % cols;
  head.y = (head.y + rows) % rows;

  snake.push(head); // নতুন মাথা যোগ

  // যদি খাবার না খেয়ে থাকে, তাহলে লেজ থেকে একটা ব্লক বাদ (নাহলে অসীম লম্বা হয়ে যাবে)
  if (!(head.x === food.x && head.y === food.y)) {
    snake.shift(); // array এর প্রথম element (লেজ) সরিয়ে ফেলা
  }
}

function checkFoodCollision() {
  let head = snake[snake.length - 1];
  if (head.x === food.x && head.y === food.y) {
    placeFood(); // নতুন খাবার বসানো (সাপ এমনিতেই লম্বা হয়ে গেছে moveSnake এ, shift করা হয়নি)
  }
}

function checkSelfCollision() {
  let head = snake[snake.length - 1];
  // মাথা বাদে বাকি সব segment এর সাথে check করা
  for (let i = 0; i < snake.length - 1; i++) {
    if (snake[i].x === head.x && snake[i].y === head.y) {
      gameOver = true;
    }
  }
}

function keyPressed() {
  // Arrow key দিয়ে direction change - নিজের উল্টো দিকে সরাসরি যাওয়া বন্ধ রাখা হয়েছে
  if (keyCode === UP_ARROW && dir.y === 0) dir = createVector(0, -1);
  else if (keyCode === DOWN_ARROW && dir.y === 0) dir = createVector(0, 1);
  else if (keyCode === LEFT_ARROW && dir.x === 0) dir = createVector(-1, 0);
  else if (keyCode === RIGHT_ARROW && dir.x === 0) dir = createVector(1, 0);
  else if (key === 'r' || key === 'R') {
    // restart
    snake = [createVector(5, 5)];
    dir = createVector(1, 0);
    gameOver = false;
    placeFood();
  }
}
```

---

## 12. GAME #2 — PONG (দুই খেলোয়াড়ের বল-প্যাডেল খেলা)

```javascript
// ============================================
// PONG GAME
// বাম প্যাডেল: W (উপর) / S (নিচ) ... ডান প্যাডেল: mouse দিয়ে নিয়ন্ত্রিত
// ============================================

let ballX, ballY;
let ballSpeedX = 5, ballSpeedY = 3;
let ballSize = 20;

let paddleW = 15, paddleH = 100;
let leftY, rightY;

let leftScore = 0, rightScore = 0;

function setup() {
  createCanvas(600, 400);
  ballX = width / 2;
  ballY = height / 2;
  leftY = height / 2 - paddleH / 2;
  rightY = height / 2 - paddleH / 2;
}

function draw() {
  background(0);

  // মাঝখানে dashed line
  stroke(255);
  for (let y = 0; y < height; y += 20) {
    line(width / 2, y, width / 2, y + 10);
  }

  // ---- বাম প্যাডেল (keyboard W/S দিয়ে নিয়ন্ত্রিত) ----
  if (keyIsDown(87)) leftY -= 6;   // W key
  if (keyIsDown(83)) leftY += 6;   // S key
  leftY = constrain(leftY, 0, height - paddleH); // canvas এর বাইরে না যাওয়ার জন্য

  // ---- ডান প্যাডেল (mouse দিয়ে নিয়ন্ত্রিত) ----
  rightY = constrain(mouseY - paddleH / 2, 0, height - paddleH);

  noStroke();
  fill(255);
  rect(20, leftY, paddleW, paddleH);
  rect(width - 20 - paddleW, rightY, paddleW, paddleH);

  // ---- বল movement ----
  ballX += ballSpeedX;
  ballY += ballSpeedY;

  // উপর-নিচ দেয়ালে বাউন্স
  if (ballY < 0 || ballY > height) ballSpeedY *= -1;

  // বাম প্যাডেল এর সাথে collision
  if (ballX < 20 + paddleW && ballY > leftY && ballY < leftY + paddleH) {
    ballSpeedX *= -1;
    ballX = 20 + paddleW; // প্যাডেলের ভেতরে ঢুকে যাওয়া আটকানো
  }

  // ডান প্যাডেল এর সাথে collision
  if (ballX > width - 20 - paddleW && ballY > rightY && ballY < rightY + paddleH) {
    ballSpeedX *= -1;
    ballX = width - 20 - paddleW;
  }

  // কেউ পয়েন্ট পেলে (বল কোনো একপাশে সম্পূর্ণ চলে গেলে)
  if (ballX < 0) {
    rightScore++;
    resetBall();
  } else if (ballX > width) {
    leftScore++;
    resetBall();
  }

  ellipse(ballX, ballY, ballSize, ballSize);

  // স্কোর দেখানো
  textSize(32);
  textAlign(CENTER);
  text(leftScore, width / 4, 50);
  text(rightScore, (width / 4) * 3, 50);
}

function resetBall() {
  ballX = width / 2;
  ballY = height / 2;
  ballSpeedX *= -1; // পয়েন্ট হারানো দিকে আবার সার্ভ যাবে
}
```

---

## 13. GAME #3 — BRICK BREAKER (ইট ভাঙা খেলা)

```javascript
// ============================================
// BRICK BREAKER
// মাউস দিয়ে প্যাডেল নিয়ন্ত্রণ, বল দিয়ে সব ইট ভাঙতে হবে
// ============================================

let paddleX;
let paddleW = 100, paddleH = 15;

let ballX, ballY, ballSize = 16;
let ballSpeedX = 4, ballSpeedY = -4;

let bricks = []; // সব ইটের array
let rowsCount = 5, colsCount = 8;
let brickW, brickH = 25;

let gameWon = false, gameOver = false;

function setup() {
  createCanvas(640, 480);
  paddleX = width / 2 - paddleW / 2;
  ballX = width / 2;
  ballY = height - 100;

  brickW = width / colsCount;

  // grid আকারে ইট বসানো
  for (let r = 0; r < rowsCount; r++) {
    for (let c = 0; c < colsCount; c++) {
      bricks.push({
        x: c * brickW,
        y: r * brickH + 40,
        alive: true // ভাঙা হয়ে গেলে false হবে
      });
    }
  }
}

function draw() {
  background(15);

  if (gameOver) {
    showMessage("GAME OVER", color(255, 0, 0));
    return;
  }
  if (gameWon) {
    showMessage("YOU WIN!", color(0, 255, 0));
    return;
  }

  // ---- প্যাডেল (মাউস দিয়ে) ----
  paddleX = constrain(mouseX - paddleW / 2, 0, width - paddleW);
  fill(255);
  rect(paddleX, height - 20, paddleW, paddleH);

  // ---- বল movement ----
  ballX += ballSpeedX;
  ballY += ballSpeedY;

  // দেয়ালে বাউন্স (বাম-ডান, উপর)
  if (ballX < 0 || ballX > width) ballSpeedX *= -1;
  if (ballY < 0) ballSpeedY *= -1;

  // প্যাডেল এ লাগলে বাউন্স
  if (ballY + ballSize / 2 > height - 20 &&
      ballX > paddleX && ballX < paddleX + paddleW) {
    ballSpeedY *= -1;
  }

  // নিচে পড়ে গেলে গেম ওভার
  if (ballY > height) {
    gameOver = true;
  }

  fill(255, 200, 0);
  circle(ballX, ballY, ballSize);

  // ---- ইট গুলো আঁকা এবং collision check ----
  let aliveCount = 0;
  for (let b of bricks) {
    if (!b.alive) continue; // ভাঙা ইট আঁকা হবে না
    aliveCount++;

    fill(100, 200, 255);
    stroke(0);
    rect(b.x, b.y, brickW - 2, brickH - 2);

    // বল আর ইট এর collision check (rectangle collision)
    if (ballX > b.x && ballX < b.x + brickW &&
        ballY > b.y && ballY < b.y + brickH) {
      b.alive = false;      // ইট ভেঙে গেল
      ballSpeedY *= -1;     // বল বাউন্স করবে
    }
  }

  if (aliveCount === 0) gameWon = true; // সব ইট শেষ হয়ে গেলে জয়
}

function showMessage(msg, col) {
  fill(col);
  textSize(40);
  textAlign(CENTER, CENTER);
  text(msg, width / 2, height / 2);
}
```

---

## 14. GAME #4 — FLAPPY BIRD CLONE

```javascript
// ============================================
// FLAPPY BIRD
// Spacebar/click চাপলে পাখি লাফ দেয়, pipe এর ফাঁক দিয়ে যেতে হবে
// ============================================

let birdY, birdVelocity = 0;
let gravity = 0.6;
let flapStrength = -10;
let birdX = 100, birdSize = 30;

let pipes = [];
let pipeWidth = 60;
let pipeGap = 150;
let pipeSpeed = 3;

let score = 0;
let gameOver = false;

function setup() {
  createCanvas(500, 600);
  birdY = height / 2;
  spawnPipe();
}

function spawnPipe() {
  // topHeight = উপরের pipe এর উচ্চতা, random রাখা হচ্ছে difficulty এর জন্য
  let topHeight = random(50, height - pipeGap - 50);
  pipes.push({ x: width, top: topHeight, passed: false });
}

function draw() {
  background(135, 206, 235); // আকাশের রঙ

  if (gameOver) {
    fill(255, 0, 0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("GAME OVER\nClick to Restart", width / 2, height / 2);
    return;
  }

  // ---- পাখির physics (gravity + jump) ----
  birdVelocity += gravity;   // প্রতি frame এ নিচের দিকে টান বাড়ছে
  birdY += birdVelocity;

  fill(255, 220, 0);
  circle(birdX, birdY, birdSize);

  // মাটি/আকাশের বাইরে গেলে গেম ওভার
  if (birdY > height || birdY < 0) {
    gameOver = true;
  }

  // ---- Pipe movement, drawing, collision ----
  for (let i = pipes.length - 1; i >= 0; i--) {
    let p = pipes[i];
    p.x -= pipeSpeed;

    fill(0, 150, 0);
    rect(p.x, 0, pipeWidth, p.top);                                  // উপরের pipe
    rect(p.x, p.top + pipeGap, pipeWidth, height - p.top - pipeGap); // নিচের pipe

    // collision check - পাখি pipe এর x range এ আছে কিনা এবং gap এর বাইরে আছে কিনা
    if (birdX + birdSize / 2 > p.x && birdX - birdSize / 2 < p.x + pipeWidth) {
      if (birdY - birdSize / 2 < p.top || birdY + birdSize / 2 > p.top + pipeGap) {
        gameOver = true;
      }
    }

    // score বাড়ানো (পাখি pipe পার হয়ে গেলে)
    if (!p.passed && p.x + pipeWidth < birdX) {
      score++;
      p.passed = true;
    }

    // screen থেকে বের হয়ে গেলে pipe array থেকে বাদ
    if (p.x < -pipeWidth) {
      pipes.splice(i, 1);
    }
  }

  // নতুন pipe generate করা (নির্দিষ্ট দূরত্ব পর পর)
  if (pipes[pipes.length - 1].x < width - 200) {
    spawnPipe();
  }

  // স্কোর দেখানো
  fill(255);
  textSize(28);
  textAlign(CENTER);
  text(score, width / 2, 50);
}

function mousePressed() {
  if (gameOver) {
    // restart
    pipes = [];
    birdY = height / 2;
    birdVelocity = 0;
    score = 0;
    gameOver = false;
    spawnPipe();
  } else {
    birdVelocity = flapStrength; // লাফ
  }
}

function keyPressed() {
  if (key === ' ' && !gameOver) {
    birdVelocity = flapStrength;
  }
}
```

---

## 15. GAME #5 — SIMPLE SHOOTER (Space Shooter style, খুব সহজ ভার্সন)

```javascript
// ============================================
// SIMPLE SPACE SHOOTER
// Left/Right দিয়ে জাহাজ নিয়ন্ত্রণ, Spacebar দিয়ে গুলি, উপর থেকে শত্রু আসবে
// ============================================

let shipX, shipY;
let shipSize = 40;
let bullets = [];   // active bullet গুলোর array
let enemies = [];   // active শত্রুদের array
let score = 0;
let lives = 3;
let gameOver = false;

function setup() {
  createCanvas(500, 600);
  shipX = width / 2;
  shipY = height - 60;
}

function draw() {
  background(10, 10, 30);

  if (gameOver) {
    fill(255, 0, 0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("GAME OVER\nScore: " + score, width / 2, height / 2);
    return;
  }

  // ---- জাহাজ নিয়ন্ত্রণ (Left/Right arrow) ----
  if (keyIsDown(LEFT_ARROW)) shipX -= 6;
  if (keyIsDown(RIGHT_ARROW)) shipX += 6;
  shipX = constrain(shipX, shipSize / 2, width - shipSize / 2);

  // জাহাজ আঁকা (ত্রিভুজ আকারে)
  fill(0, 255, 150);
  triangle(shipX, shipY - shipSize / 2,
            shipX - shipSize / 2, shipY + shipSize / 2,
            shipX + shipSize / 2, shipY + shipSize / 2);

  // ---- Bullets update ও draw ----
  for (let i = bullets.length - 1; i >= 0; i--) {
    let b = bullets[i];
    b.y -= 8; // উপরের দিকে যাচ্ছে
    fill(255, 255, 0);
    rect(b.x - 2, b.y, 4, 10);

    if (b.y < 0) bullets.splice(i, 1); // screen এর বাইরে গেলে মুছে ফেলা
  }

  // ---- Enemies spawn (random সময়ে) ----
  if (frameCount % 40 === 0) { // প্রতি ৪০ frame এ একটা করে নতুন শত্রু
    enemies.push({ x: random(30, width - 30), y: -20, size: 30 });
  }

  // ---- Enemies update, draw, collision ----
  for (let i = enemies.length - 1; i >= 0; i--) {
    let e = enemies[i];
    e.y += 2.5; // নিচে নেমে আসছে

    fill(255, 60, 60);
    ellipse(e.x, e.y, e.size, e.size);

    // জাহাজের সাথে ধাক্কা লাগলে
    if (dist(e.x, e.y, shipX, shipY) < e.size / 2 + shipSize / 2) {
      enemies.splice(i, 1);
      lives--;
      if (lives <= 0) gameOver = true;
      continue;
    }

    // bullet এর সাথে collision check
    let hit = false;
    for (let j = bullets.length - 1; j >= 0; j--) {
      let b = bullets[j];
      if (dist(e.x, e.y, b.x, b.y) < e.size / 2) {
        enemies.splice(i, 1);
        bullets.splice(j, 1);
        score += 10;
        hit = true;
        break;
      }
    }
    if (hit) continue;

    // নিচে পুরোপুরি চলে গেলে বাদ
    if (e.y > height + 20) enemies.splice(i, 1);
  }

  // ---- UI: score ও lives ----
  fill(255);
  textSize(18);
  textAlign(LEFT);
  text("Score: " + score, 10, 25);
  text("Lives: " + lives, 10, 50);
}

function keyPressed() {
  if (key === ' ' && !gameOver) {
    bullets.push({ x: shipX, y: shipY - shipSize / 2 }); // জাহাজের মাথা থেকে গুলি
  }
}
```

---

## 16. Text, UI, Restart/Game-State প্যাটার্ন (যেকোনো গেমে কাজে লাগবে)

```javascript
let gameState = "menu"; // "menu", "playing", "gameover" - state machine pattern

function draw() {
  background(20);

  if (gameState === "menu") {
    textAlign(CENTER, CENTER);
    textSize(28);
    fill(255);
    text("Click to Start", width / 2, height / 2);
  }
  else if (gameState === "playing") {
    // এখানে মূল গেম লজিক চলবে
    text("Playing...", width / 2, height / 2);
  }
  else if (gameState === "gameover") {
    text("Game Over - Click to Restart", width / 2, height / 2);
  }
}

function mousePressed() {
  if (gameState === "menu") gameState = "playing";
  else if (gameState === "gameover") gameState = "menu";
}
```

---

## 17. QUICK EXAM STRATEGY / জলদি মনে রাখার টিপস

1. **যেকোনো animation** = variable declare করো `draw()` এর বাইরে (global), প্রতি `draw()` cycle এ update করো, শেষে সেই variable দিয়ে shape আঁকো।
2. **যেকোনো game** = এই ৫টা জিনিস লাগবেই:
   - Player object/variable (position)
   - Movement logic (keyboard/mouse দিয়ে বা physics দিয়ে)
   - Obstacle/target array (enemies, pipes, bricks)
   - Collision detection function
   - Score/game-over state variable
3. **Solar System / Orbit ধরনের যেকোনো কিছু** = `translate()` দিয়ে center সরাও, `cos()`/`sin()` দিয়ে বৃত্তাকার position বের করো, angle প্রতি frame এ বাড়াও।
4. Class লিখতে সমস্যা হলে সরাসরি array of plain objects (`{x:.., y:..}`) ব্যবহার করেও একই কাজ করা যায় (Section 15 দেখো)।
5. `background()` প্রথমেই `draw()` তে দিতে ভুলো না — নাহলে সব shape জমে থাকবে।
6. Exam এ নতুন কিছু চাইলে — এই file এর সবচেয়ে কাছাকাছি example খুঁজে বের করে সেটার variable/logic কে নতুন নাম আর নতুন shape দিয়ে বদলে ফেলো। Structure প্রায় সবসময় একই থাকে।

---

*Good luck for your exam! সব code test করা এবং কাজ করে এমন — শুধু বুঝে বুঝে copy করলেই হবে।*
