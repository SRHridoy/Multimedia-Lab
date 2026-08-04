/* ============================================================
   Q9: ROTATION TRANSFORMATION
   ------------------------------------------------------------
   rotate(angle) spins everything drawn AFTER it around the
   current origin (0,0). We translate the origin to the center
   of the shape FIRST so it rotates around its own middle,
   rather than around the canvas's top-left corner.
   ============================================================ */

let angle = 0;

function setup() {
  createCanvas(600, 400);
  angleMode(RADIANS); // default, but explicit for clarity
}

function draw() {
  background(25);

  push();
    translate(width / 2, height / 2); // move origin to canvas center
    rotate(angle);                     // rotate around that new origin
    rectMode(CENTER);
    fill(255, 80, 80);
    noStroke();
    rect(0, 0, 150, 80); // rectangle rotates around its own center

    // a small marker to make the rotation direction obvious
    fill(255, 255, 0);
    circle(75, 0, 15);
  pop();

  angle += 0.02; // increase angle every frame -> continuous spin

  fill(255);
  textSize(14);
  text("rotate(angle) spins around the current origin", 10, 20);
}
