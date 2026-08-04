/* ============================================================
   Q14: CHANGE COLOR & SIZE OF SHAPE ON MOUSE CLICK
   ------------------------------------------------------------
   Every time the mouse is clicked, the shape gets a brand-new
   random color and a brand-new random size.
   The mousePressed() function runs automatically ONCE per click.
   ============================================================ */

let shapeSize = 100;
let shapeColor;

function setup() {
  createCanvas(600, 400);
  shapeColor = color(100, 150, 255); // starting color
}

function draw() {
  background(30);

  noStroke();
  fill(shapeColor);
  circle(width / 2, height / 2, shapeSize);

  fill(255);
  textSize(14);
  text("Click anywhere to randomize color & size", 10, 20);
  text("current size: " + shapeSize, 10, 40);
}

// ---------- p5.js built-in event: fires automatically on every click ----------
function mousePressed() {
  shapeSize = random(40, 250);                          // new random size
  shapeColor = color(random(255), random(255), random(255)); // new random color
}
