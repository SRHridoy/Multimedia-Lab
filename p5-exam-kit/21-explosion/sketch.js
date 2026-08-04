/* ============================================================
   Q21: EXPLOSION EFFECT TRIGGERED BY MOUSE CLICK
   ------------------------------------------------------------
   On every mouse click, a burst of particles is created that
   shoots outward in all directions from the click point, then
   fades away (gravity is also applied for a realistic feel).
   ============================================================ */

let explosionParticles = [];

class ExplosionParticle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    // pick a random direction (angle) and random speed -> radial burst
    let angle = random(TWO_PI);
    let speed = random(2, 8);
    this.vx = cos(angle) * speed;
    this.vy = sin(angle) * speed;
    this.life = 255;
    this.col = color(random(200, 255), random(0, 150), 0); // fire colors
  }

  update() {
    this.vy += 0.15;     // slight gravity pulls particles down
    this.x += this.vx;
    this.y += this.vy;
    this.life -= 5;       // fade speed
  }

  display() {
    noStroke();
    fill(red(this.col), green(this.col), blue(this.col), this.life);
    circle(this.x, this.y, 8);
  }

  isDead() {
    return this.life <= 0;
  }
}

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(10);

  for (let p of explosionParticles) {
    p.update();
    p.display();
  }

  // Remove faded-out particles
  explosionParticles = explosionParticles.filter(p => !p.isDead());

  fill(255);
  textSize(14);
  text("Click anywhere to trigger an explosion!", 10, 20);
  text("Particles: " + explosionParticles.length, 10, 40);
}

// ---------- Create a burst of particles at the click location ----------
function mousePressed() {
  for (let i = 0; i < 60; i++) {
    explosionParticles.push(new ExplosionParticle(mouseX, mouseY));
  }
}
