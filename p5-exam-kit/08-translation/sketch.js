/* ============================================================
   Q8: TRANSLATION TRANSFORMATION
   ------------------------------------------------------------
   translate(x, y) shifts the ENTIRE coordinate system so that
   (0,0) becomes the new point given. We use it to move a shape
   back and forth across the canvas.
   ============================================================ */

let offset = 0;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(25);

  // offset oscillates between 0 and (width-100) using sin()
  offset = map(sin(frameCount * 0.03), -1, 1, 0, width - 100);

  push();               // save the current (default) coordinate system
    translate(offset, height / 2 - 50); // move origin to (offset, 150)
    fill(0, 200, 255);
    noStroke();
    rectMode(CENTER);
    rect(0, 0, 100, 100); // drawn relative to the NEW translated origin
  pop();                // restore original coordinate system

  fill(255);
  textSize(14);
  text("translate(x, y) moves the drawing origin", 10, 20);
  text("offset x = " + int(offset), 10, 40);
}
