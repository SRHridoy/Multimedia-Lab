/* ============================================================
   Q12: INTERACTIVE TRANSFORMATIONS
   ------------------------------------------------------------
   - Mouse position controls TRANSLATION (shape follows cursor)
   - LEFT / RIGHT arrow keys control ROTATION
   - UP / DOWN arrow keys control SCALE
   ============================================================ */

let rotAngle = 0;
let scaleAmt = 1;

function setup() {
  createCanvas(600, 400);
  rectMode(CENTER);
}

function draw() {
  background(20);

  // ---------- Keyboard controls rotation & scale ----------
  if (keyIsDown(LEFT_ARROW))  rotAngle -= 0.03;
  if (keyIsDown(RIGHT_ARROW)) rotAngle += 0.03;
  if (keyIsDown(UP_ARROW))    scaleAmt = min(scaleAmt + 0.02, 3);
  if (keyIsDown(DOWN_ARROW))  scaleAmt = max(scaleAmt - 0.02, 0.2);

  push();
    translate(mouseX, mouseY); // MOUSE controls translation
    rotate(rotAngle);           // keyboard-controlled rotation
    scale(scaleAmt);            // keyboard-controlled scale
    fill(0, 200, 255);
    noStroke();
    rect(0, 0, 100, 100);
    fill(255, 0, 0);
    rect(0, -55, 15, 30); // marker to show rotation
  pop();

  fill(255);
  textSize(14);
  text("Move mouse to translate the shape", 10, 20);
  text("LEFT/RIGHT arrows: rotate | UP/DOWN arrows: scale", 10, 40);
  text("scale: " + nf(scaleAmt, 1, 2), 10, 60);
}
