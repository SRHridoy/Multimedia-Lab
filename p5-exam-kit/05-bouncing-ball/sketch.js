/* ============================================================
   Q5: BOUNCING BALL WITH BOUNDARY COLLISION DETECTION
   ------------------------------------------------------------
   A ball bounces off all four edges of the canvas by reversing
   its velocity whenever it hits a wall.
   ============================================================ */

let x, y;       // ball position
let vx, vy;     // ball velocity (speed + direction)
let r = 25;     // ball radius

function setup() {
  createCanvas(600, 400);
  x = width / 2;
  y = height / 2;
  vx = 4;   // moves right
  vy = 3;   // moves down
}

function draw() {
  background(15, 15, 25);

  // ---------- Move the ball ----------
  x += vx;
  y += vy;

  // ---------- Collision detection with the 4 walls ----------
  // Right / Left wall
  if (x + r > width || x - r < 0) {
    vx = -vx; // reverse horizontal direction
  }
  // Bottom / Top wall
  if (y + r > height || y - r < 0) {
    vy = -vy; // reverse vertical direction
  }

  // ---------- Keep ball fully inside canvas (avoid sticking) ----------
  x = constrain(x, r, width - r);
  y = constrain(y, r, height - r);

  // ---------- Draw the ball ----------
  noStroke();
  fill(255, 120, 0);
  circle(x, y, r * 2);
}
