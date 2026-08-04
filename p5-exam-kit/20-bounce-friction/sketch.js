/* ============================================================
   Q20: BOUNCING BALLS WITH FRICTION (REALISTIC COLLISION)
   ------------------------------------------------------------
   Combines GRAVITY (constant downward pull) with a BOUNCE
   energy-loss factor (restitution) and horizontal FRICTION
   (slows sideways motion) so balls settle down over time,
   just like real physics.
   ============================================================ */

let balls = [];
let gravity = 0.6;
let restitution = 0.7; // energy kept after bounce (70%) -> loses 30% energy
let friction = 0.99;    // horizontal speed multiplier each frame (slows down)

class Ball {
  constructor(x) {
    this.x = x;
    this.y = 50;
    this.r = random(20, 35);
    this.vx = random(-6, 6);
    this.vy = 0;
    this.col = color(random(150, 255), random(80, 200), random(80, 200));
  }

  update() {
    this.vy += gravity;      // constant downward acceleration
    this.x += this.vx;
    this.y += this.vy;

    this.vx *= friction;      // FRICTION: gradually slows horizontal motion

    // ---------- Floor collision ----------
    if (this.y + this.r > height) {
      this.y = height - this.r;
      this.vy *= -restitution; // bounce back, losing some energy
    }

    // ---------- Wall collision (left/right) ----------
    if (this.x - this.r < 0) {
      this.x = this.r;
      this.vx *= -restitution;
    }
    if (this.x + this.r > width) {
      this.x = width - this.r;
      this.vx *= -restitution;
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
  for (let i = 0; i < 6; i++) {
    balls.push(new Ball(random(100, 500)));
  }
}

function draw() {
  background(15, 15, 25);

  for (let b of balls) {
    b.update();
    b.display();
  }

  fill(255);
  textSize(14);
  text("Click to add another ball", 10, 20);
  text("Balls lose energy on each bounce (restitution) and slow via friction", 10, 40);
}

// Add a new ball wherever the user clicks
function mousePressed() {
  let b = new Ball(mouseX);
  b.y = mouseY;
  balls.push(b);
}
