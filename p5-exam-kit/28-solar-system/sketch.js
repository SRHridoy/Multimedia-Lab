/* ============================================================
   BONUS: SOLAR SYSTEM SIMULATION
   ------------------------------------------------------------
   Draws the Sun at the center with several planets orbiting
   around it at different distances and speeds. Uses translate()
   + rotate() so every planet naturally moves in a perfect
   circle around the sun, and demonstrates nested transformations
   (a moon orbiting a planet, which orbits the sun).
   ============================================================ */

// Each planet: distance from sun, size, color, orbit speed, current angle
let planets = [
  { dist: 60,  size: 10, col: [180, 180, 180], speed: 0.04, angle: 0 },   // Mercury
  { dist: 90,  size: 14, col: [230, 200, 130], speed: 0.03, angle: 1 },   // Venus
  { dist: 130, size: 16, col: [80, 140, 255],  speed: 0.02, angle: 2 },   // Earth
  { dist: 170, size: 12, col: [220, 100, 60],  speed: 0.017, angle: 3 },  // Mars
  { dist: 230, size: 30, col: [230, 180, 120], speed: 0.008, angle: 4 },  // Jupiter
  { dist: 290, size: 25, col: [210, 180, 140], speed: 0.006, angle: 5 }   // Saturn
];

let moonAngle = 0; // Earth's moon orbit angle

function setup() {
  createCanvas(700, 500);
}

function draw() {
  background(5, 5, 15); // deep space

  // ---------- Draw background stars ----------
  randomSeed(1); // fixed seed so stars don't flicker/change every frame
  fill(255);
  noStroke();
  for (let i = 0; i < 100; i++) {
    circle(random(width), random(height), 2);
  }
  randomSeed(); // reset to true randomness for everything else below

  push();
    translate(width / 2, height / 2); // move origin to the Sun's position

    // ---------- Draw orbit paths (thin circles) ----------
    noFill();
    stroke(60);
    for (let p of planets) {
      circle(0, 0, p.dist * 2);
    }

    // ---------- Draw the Sun ----------
    noStroke();
    fill(255, 200, 0);
    circle(0, 0, 50);

    // ---------- Draw each planet ----------
    for (let p of planets) {
      p.angle += p.speed; // advance this planet's orbit angle every frame

      push();
        rotate(p.angle);        // rotate around the SUN by this planet's angle
        translate(p.dist, 0);    // move outward along that rotated axis
        fill(p.col[0], p.col[1], p.col[2]);
        noStroke();
        circle(0, 0, p.size);

        // ---------- Earth's moon: a SECOND, nested orbit ----------
        if (p === planets[2]) { // planets[2] is Earth
          push();
            rotate(moonAngle);        // moon orbits AROUND Earth's position
            translate(p.size + 10, 0);
            fill(200);
            circle(0, 0, 5);
          pop();
        }
      pop();
    }
  pop();

  moonAngle += 0.15; // moon orbits faster than any planet

  fill(255);
  textSize(14);
  text("Solar System: nested translate()+rotate() transformations", 10, 20);
}
