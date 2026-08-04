/* ============================================================
   Q10: SCALING TRANSFORMATION
   ------------------------------------------------------------
   scale(s) multiplies the size of everything drawn afterwards.
   scale(2) = double size, scale(0.5) = half size.
   We animate the scale factor between small and large using sin().
   ============================================================ */

function setup() {
  createCanvas(600, 400);
  rectMode(CENTER);
}

function draw() {
  background(25);

  // scaleFactor oscillates between 0.3 and 2.0
  let scaleFactor = map(sin(frameCount * 0.04), -1, 1, 0.3, 2.0);

  push();
    translate(width / 2, height / 2); // scale from the center
    scale(scaleFactor);                // apply scaling
    fill(120, 255, 120);
    noStroke();
    rect(0, 0, 100, 100); // base size 100x100, visually resized by scale()
  pop();

  fill(255);
  textSize(14);
  text("scale(factor) resizes shapes drawn after it", 10, 20);
  text("current scale: " + nf(scaleFactor, 1, 2) + "x", 10, 40);
}
