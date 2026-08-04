/* ============================================================
   Q7: MULTIPLE MOVING OBJECTS, DIFFERENT SPEEDS & DIRECTIONS
   ------------------------------------------------------------
   We define a Mover class (object blueprint). Each Mover has its
   own random position, velocity and color, and bounces off walls
   independently of the others.
   ============================================================ */

let movers = [];       // array that will hold all Mover objects
let NUM_MOVERS = 15;   // how many moving shapes to create

// ---------- Mover CLASS DEFINITION (start) ----------
class Mover {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.r = random(10, 30);                 // random radius
    this.vx = random(-3, 3);                  // random x speed/direction
    this.vy = random(-3, 3);                  // random y speed/direction
    this.col = color(random(255), random(255), random(255));
  }

  // move() updates this object's own position every frame
  move() {
    this.x += this.vx;
    this.y += this.vy;

    // bounce off edges (boundary collision)
    if (this.x - this.r < 0 || this.x + this.r > width) this.vx *= -1;
    if (this.y - this.r < 0 || this.y + this.r > height) this.vy *= -1;
  }

  // display() draws this object
  display() {
    noStroke();
    fill(this.col);
    circle(this.x, this.y, this.r * 2);
  }
}
// ---------- Mover CLASS DEFINITION (end) ----------

function setup() {
  createCanvas(600, 400);
  // Create NUM_MOVERS independent Mover objects
  for (let i = 0; i < NUM_MOVERS; i++) {
    movers.push(new Mover());
  }
}

function draw() {
  background(20);

  // Loop through every mover: update then draw it
  for (let m of movers) {
    m.move();
    m.display();
  }

  fill(255);
  noStroke();
  textSize(14);
  text("Objects: " + movers.length, 10, 20);
}
