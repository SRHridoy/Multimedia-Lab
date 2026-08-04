/* ============================================================
   Q15: CONTROL OBJECT MOVEMENT WITH KEYBOARD (ARROWS OR WASD)
   ------------------------------------------------------------
   keyIsDown() checks held-down keys every frame, letting the
   player object move smoothly and continuously while held.
   ============================================================ */

let px, py;      // player position
let pSpeed = 5;  // movement speed
let pSize = 40;

function setup() {
  createCanvas(600, 400);
  px = width / 2;
  py = height / 2;
}

function draw() {
  background(25);

  // ---------- Arrow keys ----------
  if (keyIsDown(LEFT_ARROW))  px -= pSpeed;
  if (keyIsDown(RIGHT_ARROW)) px += pSpeed;
  if (keyIsDown(UP_ARROW))    py -= pSpeed;
  if (keyIsDown(DOWN_ARROW))  py += pSpeed;

  // ---------- WASD keys (letter key codes) ----------
  if (keyIsDown(65)) px -= pSpeed; // A = left
  if (keyIsDown(68)) px += pSpeed; // D = right
  if (keyIsDown(87)) py -= pSpeed; // W = up
  if (keyIsDown(83)) py += pSpeed; // S = down

  // ---------- Keep the player inside the canvas ----------
  px = constrain(px, pSize / 2, width - pSize / 2);
  py = constrain(py, pSize / 2, height - pSize / 2);

  // ---------- Draw the player ----------
  noStroke();
  fill(0, 220, 150);
  rectMode(CENTER);
  rect(px, py, pSize, pSize, 8); // rounded-corner square

  fill(255);
  textSize(14);
  text("Use ARROW KEYS or WASD to move the square", 10, 20);
}
