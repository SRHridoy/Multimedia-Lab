/* ============================================================
   Q4: SHAPE MOVING ACROSS THE CANVAS (CONTINUOUS MOTION)
   ------------------------------------------------------------
   A circle moves from left to right forever, wrapping around
   once it exits the canvas edge.
   ============================================================ */

let x;      // x position of the moving shape
let y;      // y position (stays constant here)
let speed;  // how many pixels it moves per frame

function setup() {
  createCanvas(600, 400);
  x = 0;            // start at the left edge
  y = height / 2;    // vertically centered
  speed = 4;         // move 4px every frame
}

function draw() {
  background(20, 20, 40);

  // ---------- Update position ----------
  x = x + speed; // move to the right every frame

  // If it goes past the right edge, wrap back to the left
  if (x > width + 30) {
    x = -30;
  }

  // ---------- Draw a trail (optional visual flair) ----------
  noStroke();
  fill(0, 255, 200);
  circle(x, y, 60); // the moving shape itself

  // Ground reference line
  stroke(100);
  line(0, y + 40, width, y + 40);

  // Info text
  noStroke();
  fill(255);
  textSize(14);
  text("x position: " + int(x), 10, 20);
}
