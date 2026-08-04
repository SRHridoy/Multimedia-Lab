/* ============================================================
   Q27: SHOOTING GAME (BULLETS vs TARGETS, WITH SCORE)
   ------------------------------------------------------------
   - Move the shooter left/right with LEFT/RIGHT arrow keys
   - Press SPACE (or click) to fire a bullet upward
   - Targets spawn at the top and drift down; a bullet hitting a
     target removes both and increases the score.
   ============================================================ */

let shooterX;
let shooterW = 40, shooterH = 20;
let bullets = [];   // each bullet: {x, y}
let targets = [];   // each target: {x, y, r}
let score = 0;
let spawnTimer = 0;

function setup() {
  createCanvas(600, 400);
  shooterX = width / 2;
}

function draw() {
  background(15, 15, 30);

  // ---------- Move shooter ----------
  if (keyIsDown(LEFT_ARROW))  shooterX -= 6;
  if (keyIsDown(RIGHT_ARROW)) shooterX += 6;
  shooterX = constrain(shooterX, shooterW / 2, width - shooterW / 2);

  // ---------- Spawn targets periodically ----------
  spawnTimer++;
  if (spawnTimer > 60) {
    targets.push({ x: random(30, width - 30), y: -20, r: 18, speed: random(1, 2.5) });
    spawnTimer = 0;
  }

  // ---------- Update + draw bullets (move upward) ----------
  for (let i = bullets.length - 1; i >= 0; i--) {
    bullets[i].y -= 8; // bullets travel upward
    if (bullets[i].y < 0) {
      bullets.splice(i, 1); // remove bullets that leave the screen
      continue;
    }
    fill(255, 255, 0);
    noStroke();
    rect(bullets[i].x - 2, bullets[i].y, 4, 12);
  }

  // ---------- Update + draw targets (move downward) ----------
  for (let i = targets.length - 1; i >= 0; i--) {
    let t = targets[i];
    t.y += t.speed;

    fill(255, 60, 60);
    noStroke();
    circle(t.x, t.y, t.r * 2);

    // Remove targets that reach the bottom (missed)
    if (t.y - t.r > height) {
      targets.splice(i, 1);
    }
  }

  // ---------- COLLISION DETECTION: bullets vs targets ----------
  for (let i = bullets.length - 1; i >= 0; i--) {
    for (let j = targets.length - 1; j >= 0; j--) {
      if (!bullets[i] || !targets[j]) continue;
      let d = dist(bullets[i].x, bullets[i].y, targets[j].x, targets[j].y);
      if (d < targets[j].r) {
        bullets.splice(i, 1); // remove the bullet
        targets.splice(j, 1); // remove the target
        score++;                // increase score
        break; // this bullet is gone, stop checking it against more targets
      }
    }
  }

  // ---------- Draw the shooter ----------
  fill(0, 220, 255);
  rectMode(CENTER);
  rect(shooterX, height - 20, shooterW, shooterH, 4);
  rectMode(CORNER);

  // ---------- HUD ----------
  fill(255);
  textSize(18);
  text("Score: " + score, 10, 25);
  textSize(14);
  text("LEFT/RIGHT to move, SPACE or CLICK to shoot", 10, height - 5);
}

// ---------- Fire a bullet ----------
function fireBullet() {
  bullets.push({ x: shooterX, y: height - 30 });
}

function keyPressed() {
  if (key === " ") fireBullet();
}

function mousePressed() {
  fireBullet();
}
