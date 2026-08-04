/* ============================================================
   Q18: GLOW / PULSING EFFECT USING SINE & COSINE
   ------------------------------------------------------------
   A "glow" is faked by drawing several transparent circles of
   increasing size on top of each other, with the overall
   brightness/size pulsing via sin().
   ============================================================ */

function setup() {
  createCanvas(600, 400);
  colorMode(RGB, 255, 255, 255, 255);
}

function draw() {
  background(5, 5, 15);

  // pulse value oscillates smoothly between 0 and 1
  let pulse = (sin(frameCount * 0.05) + 1) / 2; // sin() → -1..1, remapped to 0..1

  let baseSize = map(pulse, 0, 1, 40, 100);   // core circle size pulses
  let glowLayers = 6;                          // number of glow rings

  push();
    translate(width / 2, height / 2);

    // ---------- Draw glow rings from largest+faintest to smallest+brightest ----------
    for (let i = glowLayers; i > 0; i--) {
      let size = baseSize + i * 25;
      let alpha = map(i, glowLayers, 0, 5, 60) * pulse; // fainter as rings grow
      noStroke();
      fill(0, 200, 255, alpha);
      circle(0, 0, size);
    }

    // ---------- Bright core ----------
    fill(255, 255, 255, 220);
    circle(0, 0, baseSize * 0.5);
  pop();

  // A second pulsing element using cos() for variety, moving side to side
  let cx = width / 2 + cos(frameCount * 0.03) * 200;
  fill(255, 150, 0, 150);
  noStroke();
  circle(cx, 350, 30 + sin(frameCount * 0.1) * 15);

  fill(255);
  textSize(14);
  text("Glow pulses using sin()/cos() of frameCount", 10, 20);
}
