/* ============================================================
   Q13: SHAPES FOLLOW THE MOUSE (WITH SMOOTH "EASING" TRAIL)
   ------------------------------------------------------------
   Each follower shape chases the one before it with a delay,
   creating a smooth snake-like trail behind the cursor.
   ============================================================ */

let numFollowers = 12;
let fx = [], fy = []; // arrays holding x/y of each follower segment

function setup() {
  createCanvas(600, 400);
  // Initialize every follower at the center to start
  for (let i = 0; i < numFollowers; i++) {
    fx.push(width / 2);
    fy.push(height / 2);
  }
}

function draw() {
  background(15, 15, 25);

  // ---------- The first follower directly targets the mouse ----------
  let easing = 0.2; // how quickly it "catches up" (0-1)
  fx[0] += (mouseX - fx[0]) * easing;
  fy[0] += (mouseY - fy[0]) * easing;

  // ---------- Each following segment chases the PREVIOUS segment ----------
  for (let i = 1; i < numFollowers; i++) {
    fx[i] += (fx[i - 1] - fx[i]) * easing;
    fy[i] += (fy[i - 1] - fy[i]) * easing;
  }

  // ---------- Draw all segments, largest (head) to smallest (tail) ----------
  noStroke();
  for (let i = 0; i < numFollowers; i++) {
    let size = map(i, 0, numFollowers - 1, 40, 8); // shrink towards the tail
    fill(255 - i * 15, 100 + i * 8, 200);
    circle(fx[i], fy[i], size);
  }

  fill(255);
  textSize(14);
  text("Move the mouse around the canvas", 10, 20);
}
