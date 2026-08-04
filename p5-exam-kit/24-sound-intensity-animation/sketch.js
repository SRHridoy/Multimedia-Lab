/* ============================================================
   Q24: ANIMATION DRIVEN BY SOUND INPUT / AUDIO INTENSITY
   ------------------------------------------------------------
   Uses p5.AudioIn + p5.Amplitude to measure how LOUD the
   microphone input is right now, then uses that volume level
   (0.0 - 1.0) to drive a circle's size/color in real time.
   Click the canvas first to grant microphone permission.
   ============================================================ */

let mic;
let amplitude;   // measures overall loudness (volume)
let started = false;
let smoothedLevel = 0; // smoothed volume, avoids jittery animation

function setup() {
  createCanvas(600, 400);
  mic = new p5.AudioIn();
  amplitude = new p5.Amplitude();
  amplitude.setInput(mic);
}

function draw() {
  background(10);

  if (!started) {
    fill(255);
    textAlign(CENTER, CENTER);
    text("Click anywhere to enable microphone\n(then try clapping or talking!)", width / 2, height / 2);
    textAlign(LEFT, BASELINE);
    return;
  }

  // ---------- Read current volume level (0.0 = silent, 1.0 = loudest) ----------
  let level = amplitude.getLevel();

  // Smooth it out with linear interpolation (lerp) so it doesn't flicker
  smoothedLevel = lerp(smoothedLevel, level, 0.2);

  // ---------- Map volume to visual properties ----------
  let diameter = map(smoothedLevel, 0, 0.5, 50, 400, true); // clamp with true
  let hueAmt = map(smoothedLevel, 0, 0.5, 150, 0, true);     // color shifts with volume

  colorMode(HSB, 360, 100, 100);
  noStroke();
  fill(hueAmt, 80, 100);
  circle(width / 2, height / 2, diameter);
  colorMode(RGB, 255);

  fill(255);
  textSize(14);
  text("Volume level: " + nf(smoothedLevel, 1, 3), 10, 20);
  text("Louder sound = bigger circle & color shift", 10, 40);
}

function mousePressed() {
  if (!started) {
    userStartAudio();
    mic.start();
    started = true;
  }
}
