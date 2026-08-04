/* ============================================================
   Q3: SHAPES + REAL-TIME MOUSE COORDINATES
   ------------------------------------------------------------
   Draws a couple of static shapes, and continuously prints the
   live mouseX / mouseY position as text on the canvas.
   ============================================================ */

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(30); // dark background

  // ---------- Some static shapes for context ----------
  fill(255, 100, 100);
  noStroke();
  circle(150, 150, 100);

  fill(100, 200, 255);
  rect(350, 100, 120, 100);

  // ---------- A shape that also moves with the mouse ----------
  fill(255, 255, 0);
  circle(mouseX, mouseY, 20); // small yellow dot follows the cursor

  // ---------- Display live mouse coordinates as TEXT ----------
  fill(255);               // white text
  textSize(20);
  text("Mouse X: " + mouseX, 20, 30);
  text("Mouse Y: " + mouseY, 20, 60);

  // Also show it near the cursor itself
  textSize(14);
  text("(" + mouseX + ", " + mouseY + ")", mouseX + 15, mouseY);
}
