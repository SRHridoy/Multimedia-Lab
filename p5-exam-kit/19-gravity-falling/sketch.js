/* ============================================================
   Q19: SIMULATE GRAVITY ON FALLING OBJECTS
   ------------------------------------------------------------
   Each ball has a vertical velocity that keeps INCREASING every
   frame due to a constant "gravity" acceleration, just like
   real free-fall. When it reaches the ground, it resets to the
   top to fall again.
   ============================================================ */

let balls = [];
let gravity = 0.5; // acceleration added to velocity every frame

class FallingBall {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = random(50, 550);
    this.y = random(-300, 0); // start above the visible canvas
    this.vy = 0;                // starts at rest (velocity = 0)
    this.r = random(15, 35);
    this.col = color(random(100, 255), random(100, 255), random(100, 255));
  }

  update() {
    this.vy += gravity;   // GRAVITY: speed increases every frame
    this.y += this.vy;     // apply the (growing) velocity to position

    // hit the ground?
    if (this.y + this.r > height) {
      this.y = height - this.r; // sit on the ground
      this.reset();               // restart the fall from the top
    }
  }

  display() {
    noStroke();
    fill(this.col);
    circle(this.x, this.y, this.r * 2);
  }
}

function setup() {
  createCanvas(600, 400);
  for (let i = 0; i < 10; i++) {
    balls.push(new FallingBall());
  }
}

function draw() {
  background(20);

  // ground line
  stroke(150);
  line(0, height - 1, width, height - 1);
  noStroke();

  for (let b of balls) {
    b.update();
    b.display();
  }

  fill(255);
  textSize(14);
  text("Balls accelerate downward due to gravity (vy += gravity)", 10, 20);
}
