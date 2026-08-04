/* ============================================================
   Q26: PONG-STYLE GAME
   ------------------------------------------------------------
   Player controls the LEFT paddle with UP/DOWN arrow keys.
   A simple AI controls the RIGHT paddle (follows the ball).
   Ball bounces off top/bottom walls and both paddles.
   First to reach a target score could be added, here we just
   track score forever.
   ============================================================ */

// Paddle settings
let paddleW = 15, paddleH = 90;
let leftY, rightY;
let paddleSpeed = 6;

// Ball settings
let ballX, ballY, ballVX, ballVY, ballR = 10;

// Scores
let leftScore = 0, rightScore = 0;

function setup() {
  createCanvas(600, 400);
  leftY = height / 2 - paddleH / 2;
  rightY = height / 2 - paddleH / 2;
  resetBall();
}

function resetBall() {
  ballX = width / 2;
  ballY = height / 2;
  ballVX = random([3, -3]);  // random starting direction (left or right)
  ballVY = random(-3, 3);
}

function draw() {
  background(10);

  // ---------- Player paddle control (LEFT side) ----------
  if (keyIsDown(UP_ARROW))   leftY -= paddleSpeed;
  if (keyIsDown(DOWN_ARROW)) leftY += paddleSpeed;
  leftY = constrain(leftY, 0, height - paddleH);

  // ---------- Simple AI for the RIGHT paddle: follows the ball's Y ----------
  let aiCenter = rightY + paddleH / 2;
  if (aiCenter < ballY - 10) rightY += paddleSpeed * 0.7; // slightly slower than player
  if (aiCenter > ballY + 10) rightY -= paddleSpeed * 0.7;
  rightY = constrain(rightY, 0, height - paddleH);

  // ---------- Move the ball ----------
  ballX += ballVX;
  ballY += ballVY;

  // Bounce off top/bottom walls
  if (ballY - ballR < 0 || ballY + ballR > height) {
    ballVY *= -1;
  }

  // ---------- Collision with LEFT paddle ----------
  if (
    ballX - ballR < paddleW &&
    ballY > leftY && ballY < leftY + paddleH &&
    ballVX < 0
  ) {
    ballVX *= -1.05; // bounce back, slightly speed up
  }

  // ---------- Collision with RIGHT paddle ----------
  if (
    ballX + ballR > width - paddleW &&
    ballY > rightY && ballY < rightY + paddleH &&
    ballVX > 0
  ) {
    ballVX *= -1.05;
  }

  // ---------- Scoring: ball passes a paddle completely ----------
  if (ballX < 0) {
    rightScore++;
    resetBall();
  }
  if (ballX > width) {
    leftScore++;
    resetBall();
  }

  // ---------- Draw paddles ----------
  noStroke();
  fill(255);
  rect(0, leftY, paddleW, paddleH);              // player paddle
  rect(width - paddleW, rightY, paddleW, paddleH); // AI paddle

  // ---------- Draw ball ----------
  circle(ballX, ballY, ballR * 2);

  // ---------- Center dashed line ----------
  stroke(100);
  for (let y = 0; y < height; y += 20) line(width / 2, y, width / 2, y + 10);
  noStroke();

  // ---------- Score display ----------
  fill(255);
  textSize(32);
  textAlign(CENTER);
  text(leftScore, width / 2 - 60, 40);
  text(rightScore, width / 2 + 60, 40);
  textAlign(LEFT);
  textSize(14);
  text("You: UP / DOWN arrows | Opponent: simple AI", 10, height - 10);
}
