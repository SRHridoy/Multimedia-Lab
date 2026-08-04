/* ============================================================
   Q16: UI ELEMENTS (SLIDER + BUTTON) CONTROLLING A SHAPE
   ------------------------------------------------------------
   - A SLIDER controls the shape's SIZE
   - A BUTTON toggles the shape's COLOR between two states
   createSlider() / createButton() are p5.js DOM helper functions.
   ============================================================ */

let sizeSlider;     // reference to the slider UI element
let colorButton;    // reference to the button UI element
let useRedColor = true; // toggled by the button

function setup() {
  createCanvas(600, 400);

  // ---------- Create the SLIDER ----------
  // createSlider(min, max, startValue)
  sizeSlider = createSlider(20, 300, 100);
  sizeSlider.position(20, 420);   // position it just below the canvas
  sizeSlider.size(200);

  // ---------- Create the BUTTON ----------
  colorButton = createButton("Toggle Color");
  colorButton.position(240, 420);
  colorButton.mousePressed(toggleColor); // attach click handler function
}

function draw() {
  background(30);

  // ---------- Read the current slider value ----------
  let currentSize = sizeSlider.value();

  noStroke();
  fill(useRedColor ? color(255, 80, 80) : color(80, 180, 255));
  circle(width / 2, height / 2, currentSize);

  fill(255);
  textSize(14);
  text("Drag the slider below to resize the circle", 10, 20);
  text("Click the button to change its color", 10, 40);
  text("size: " + currentSize, 10, 60);
}

// ---------- Called every time the button is clicked ----------
function toggleColor() {
  useRedColor = !useRedColor; // flip true/false
}
