/* ============================================================
   Q1: BASIC GEOMETRIC SHAPES WITH RGB & RANDOM COLORS
   ------------------------------------------------------------
   Demonstrates: circle, rectangle, triangle, line
   Demonstrates: fixed RGB colors AND randomly generated colors
   ============================================================ */

function setup() {
  // Create a 600x400 canvas -> this runs ONCE at the start
  createCanvas(600, 400);
}

function draw() {
  // background() is called every frame to clear/repaint the canvas
  background(240); // light grey background

  // ---------- 1. CIRCLE with a fixed RGB color ----------
  fill(255, 0, 0);      // red = R:255 G:0 B:0
  noStroke();            // no outline
  circle(100, 100, 80);  // circle(x, y, diameter)

  // ---------- 2. RECTANGLE with a fixed RGB color ----------
  fill(0, 0, 255);       // blue
  stroke(0);              // black outline
  strokeWeight(2);
  rect(250, 60, 100, 80); // rect(x, y, width, height)

  // ---------- 3. TRIANGLE with a fixed RGB color ----------
  fill(0, 200, 0);        // green
  noStroke();
  triangle(430, 140, 480, 40, 530, 140); // 3 (x,y) points

  // ---------- 4. LINE ----------
  stroke(0);               // black line
  strokeWeight(3);
  line(50, 200, 550, 200); // line(x1, y1, x2, y2)

  // ---------- 5. RANDOM COLOR SHAPES ----------
  // random(255) picks a fresh random number between 0-255 every frame
  fill(random(255), random(255), random(255));
  noStroke();
  ellipse(150, 300, 100, 100); // random colored ellipse

  fill(random(255), random(255), random(255));
  rect(300, 250, 90, 90);      // random colored square

  fill(random(255), random(255), random(255));
  triangle(480, 320, 530, 240, 580, 320); // random colored triangle

  // ---------- Labels ----------
  fill(0);
  noStroke();
  textSize(14);
  text("Fixed RGB colors (top row)", 20, 20);
  text("Randomly generated colors (bottom row, changes every frame)", 20, 230);
}
