/* ============================================================
   Q6: SHAPE WHOSE SIZE / COLOR CHANGES CONTINUOUSLY OVER TIME
   ------------------------------------------------------------
   Uses sin() driven by frameCount to smoothly oscillate the
   diameter and the hue of a circle forever.
   ============================================================ */

function setup() {
  createCanvas(600, 400);
  colorMode(HSB, 360, 100, 100); // use Hue-Saturation-Brightness mode
}

function draw() {
  background(10);

  // ---------- Size oscillation ----------
  // sin() returns a value between -1 and 1
  // map() converts that range into a useful diameter range (50 - 250)
  let diameter = map(sin(frameCount * 0.05), -1, 1, 50, 250);

  // ---------- Color oscillation ----------
  // Cycle the HUE (0-360) continuously using frameCount
  let hue = (frameCount * 1.5) % 360;

  noStroke();
  fill(hue, 80, 100); // HSB color
  circle(width / 2, height / 2, diameter);

  // ---------- Info text ----------
  fill(0, 0, 100); // white text in HSB mode
  textSize(14);
  text("diameter: " + int(diameter), 10, 20);
  text("hue: " + int(hue), 10, 40);
}
