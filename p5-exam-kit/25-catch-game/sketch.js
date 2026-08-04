/* ============================================================
   Q25: CATCH-THE-OBJECT GAME
   ------------------------------------------------------------
   Objects fall from the top of the screen. Move the basket
   (left/right arrow keys or mouse) to catch them and earn
   points. Missing a falling object does nothing extra here,
   it just disappears (you can extend it to lose lives).
   ============================================================ */

let basketX;
let basketW = 100, basketH = 20;
let fallers = [];       // array of falling objects {x, y, r, speed}
let score = 0;
let spawnTimer = 0;

function setup() {
  createCanvas(600, 400);
  basketX = width / 2;
}

function draw() {
  background(20, 20, 35);

  // ---------- Move basket with LEFT/RIGHT arrows ----------
  if (keyIsDown(LEFT_ARROW))  basketX -= 6;
  if (keyIsDown(RIGHT_ARROW)) basketX += 6;
  basketX = constrain(basketX, basketW / 2, width - basketW / 2);

  // ---------- Spawn new falling objects periodically ----------
  spawnTimer++;
  if (spawnTimer > 45) { // every 45 frames (~0.75s)
    fallers.push({
      x: random(20, width - 20),
      y: -20,
      r: random(12, 22),
      speed: random(2, 5),
      col: color(random(150, 255), random(150, 255), 0)
    });
    spawnTimer = 0;
  }

  // ---------- Update + draw falling objects ----------
  for (let i = fallers.length - 1; i >= 0; i--) {
    let f = fallers[i];
    f.y += f.speed; // fall downward

    noStroke();
    fill(f.col);
    circle(f.x, f.y, f.r * 2);

    // ---------- Check collision with the basket ----------
    let basketTop = height - 30;
    if (
      f.y + f.r > basketTop &&
      f.y - f.r < basketTop + basketH &&
      f.x > basketX - basketW / 2 &&
      f.x < basketX + basketW / 2
    ) {
      score++;              // caught! increase score
      fallers.splice(i, 1); // remove this object from the array
      continue;
    }

    // ---------- Remove if it falls off the bottom (missed) ----------
    if (f.y - f.r > height) {
      fallers.splice(i, 1);
    }
  }

  // ---------- Draw the basket ----------
  fill(0, 200, 255);
  rectMode(CENTER);
  rect(basketX, height - 20, basketW, basketH, 6);
  rectMode(CORNER);

  // ---------- HUD ----------
  fill(255);
  noStroke();
  textSize(18);
  text("Score: " + score, 10, 25);
  textSize(14);
  text("Use LEFT / RIGHT arrow keys to move the basket", 10, height - 5);
}
