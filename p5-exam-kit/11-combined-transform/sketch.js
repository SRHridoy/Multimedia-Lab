/* ============================================================
   Q11: COMBINED TRANSLATION + ROTATION + SCALING
   ------------------------------------------------------------
   Order MATTERS in p5.js transformations:
   translate() -> rotate() -> scale() is applied in that written
   order to the coordinate system (each builds on the previous).
   ============================================================ */

let angle = 0;

function setup() {
  createCanvas(600, 400);
  rectMode(CENTER);
}

function draw() {
  background(20);

  // Position moves in a circular path (translation driven by sin/cos)
  let cx = width / 2 + cos(frameCount * 0.02) * 150;
  let cy = height / 2 + sin(frameCount * 0.02) * 100;

  // Scale pulses between 0.5 and 1.5
  let s = map(sin(frameCount * 0.05), -1, 1, 0.5, 1.5);

  push();
    translate(cx, cy);   // STEP 1: move origin along the circular path
    rotate(angle);        // STEP 2: rotate around that moved origin
    scale(s);              // STEP 3: scale the (already moved+rotated) shape
    fill(255, 150, 0);
    noStroke();
    rect(0, 0, 80, 80);     // the shape itself, drawn at the new local origin
    fill(255);
    rect(0, -60, 10, 40);   // a little "flag" to visualize rotation clearly
  pop();

  angle += 0.03;

  fill(255);
  textSize(14);
  text("translate -> rotate -> scale combined", 10, 20);
}
