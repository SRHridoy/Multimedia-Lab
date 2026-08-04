/* ============================================================
   Q2: GRAPHICAL SCENE USING MULTIPLE SHAPES
   ------------------------------------------------------------
   Draws a simple "house + sun + tree" scene to show
   proper positioning & styling of shapes together.
   ============================================================ */

function setup() {
  createCanvas(600, 400);
}

function draw() {
  // ---------- Background (sky) ----------
  background(135, 206, 235); // sky blue

  // ---------- Ground ----------
  noStroke();
  fill(34, 139, 34); // forest green
  rect(0, 320, width, 80); // ground strip at bottom

  // ---------- Sun ----------
  fill(255, 204, 0);
  noStroke();
  circle(500, 70, 90);

  // ---------- House body ----------
  fill(210, 180, 140); // tan wall
  stroke(80);
  strokeWeight(2);
  rect(150, 200, 150, 120); // main house block

  // ---------- Roof (triangle) ----------
  fill(150, 40, 30); // brick red
  triangle(140, 200, 225, 130, 310, 200);

  // ---------- Door ----------
  fill(90, 60, 30);
  noStroke();
  rect(205, 260, 40, 60);

  // ---------- Window ----------
  fill(200, 230, 255);
  stroke(80);
  rect(165, 220, 35, 35);
  rect(255, 220, 35, 35);

  // ---------- Tree ----------
  // trunk
  fill(101, 67, 33);
  noStroke();
  rect(420, 260, 20, 70);
  // leaves (layered circles)
  fill(0, 100, 0);
  circle(430, 250, 70);
  circle(400, 265, 60);
  circle(460, 265, 60);

  // ---------- Clouds ----------
  fill(255);
  noStroke();
  ellipse(100, 80, 60, 30);
  ellipse(130, 70, 60, 30);
  ellipse(70, 70, 50, 25);
}
