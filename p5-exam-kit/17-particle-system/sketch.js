/* ============================================================
   Q17: PARTICLE SYSTEM - RANDOM MOVEMENT + FADE OVER TIME
   ------------------------------------------------------------
   New particles spawn continuously from the center, drift in
   random directions, shrink their "life"/alpha, and are removed
   from the array once fully faded (life <= 0).
   ============================================================ */

let particles = []; // array holding all active Particle objects

// ---------- Particle CLASS (start) ----------
class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = random(-2, 2);   // random horizontal drift
    this.vy = random(-2, 2);   // random vertical drift
    this.life = 255;            // acts as both "alpha" and "time left"
    this.r = random(4, 10);     // particle radius
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= 3; // fade a little every frame
  }

  display() {
    noStroke();
    fill(0, 220, 255, this.life); // 4th value = alpha (transparency)
    circle(this.x, this.y, this.r);
  }

  isDead() {
    return this.life <= 0; // true once fully faded
  }
}
// ---------- Particle CLASS (end) ----------

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(10, 10, 20);

  // ---------- Spawn a few new particles every frame ----------
  for (let i = 0; i < 3; i++) {
    particles.push(new Particle(width / 2, height / 2));
  }

  // ---------- Update + draw every particle ----------
  for (let p of particles) {
    p.update();
    p.display();
  }

  // ---------- Remove dead (fully faded) particles ----------
  // filter() keeps only particles where isDead() is FALSE
  particles = particles.filter(p => !p.isDead());

  fill(255);
  noStroke();
  textSize(14);
  text("Active particles: " + particles.length, 10, 20);
}
