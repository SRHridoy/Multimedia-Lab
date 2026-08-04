
let state = 'LAUNCHPAD'; 
let rocketX, rocketY;
let speed = 0, accel = 0.05, altitude = 0;
let angle = 0;
const MAX_ALTITUDE = 1500;

let flames = [], smokes = [], obstacles = [];


let launchBtn, colorSlider, speedSlider, angleSlider, shapeBtn;
let rocketColor = 40, isRoundNose = false;

let audioCtx;

function setup() {
  createCanvas(1400, 600);


  launchBtn = createButton('Launch');
  launchBtn.position(10, 10);
  launchBtn.mousePressed(launchRocket);

  shapeBtn = createButton('Change Shape');
  shapeBtn.position(70, 10);
  shapeBtn.mousePressed(() => isRoundNose = !isRoundNose);

  createSpan('<br><span style="color:#fff">Color:</span>').position(10, 35);
  colorSlider = createSlider(0, 360, 40).position(55, 38).size(80);

  createSpan('<span style="color:#fff">Thrust:</span>').position(150, 35);
  speedSlider = createSlider(1, 4, 2, 0.5).position(200, 38).size(80);

  createSpan('<span style="color:#fff">Angle:</span>').position(290, 35);
  angleSlider = createSlider(-40, 40, 0).position(335, 38).size(80);

  resetGame();
}

function draw() {
 
  let skyBg = map(altitude, 0, MAX_ALTITUDE, 200, 100);
  background(10, 15, skyBg);


  drawGround();

  rocketColor = colorSlider.value();
  if (state === 'LAUNCHPAD') {
    angle = angleSlider.value();
  }


  if (state === 'FLYING' ) {
    handleKeyboardInput();
    accel = 0.03 * speedSlider.value();
    speed += accel;

    if(altitude<=-1){
      resetGame();
    }
    rocketX += sin(radians(angle)) * (speed * 0.5);
    altitude += cos(radians(angle)) * speed;

    
    addParticles();
    spawnObstacles();

    
    if (altitude >= MAX_ALTITUDE) {
      state = 'COMPLETE';
      playSound(880, 'sine');
    }
  }

 
  updateParticles();
  updateObstacles();
  drawRocket();

 
  drawHUD();


  if (state === 'UNSUCCESSFUL' || state === 'COMPLETE') {
    drawStatusScreen();
  }
}

function handleKeyboardInput() {
  if (keyIsDown(LEFT_ARROW && rocketX>600 && rocketY >0) || keyIsDown(65)) angle -= 1;
  if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) angle += 1;
  angleSlider.value(angle);
}

function keyPressed() {
  initAudio();
  if (keyCode === 32 && state === 'LAUNCHPAD') launchRocket();
  if (key === 'r' || key === 'R') resetGame();
}

function mousePressed() {
  initAudio();
  if (state === 'FLYING' && mouseY > 80) {
    let targetAngle = degrees(atan2(mouseX - rocketX, rocketY - mouseY));
    angle = constrain(targetAngle, -40, 40);
    angleSlider.value(angle);
  }
}

function launchRocket() {
  if (state === 'LAUNCHPAD') {
    state = 'FLYING';
    playSound(150, 'sawtooth');
  }
}

function resetGame() {
  state = 'LAUNCHPAD';
  rocketX = width / 2;
  rocketY = height - 80;
  speed = 0;
  altitude = 0;
  angle = 0;
  flames = []; smokes = []; obstacles = [];
  angleSlider.value(0);
}


function drawGround() {
  let gY = height - 40 + altitude;
  if (gY < height + 50) {
    fill(30, 160, 60);
    rect(0, gY, width, height - gY); // Ground
    fill(100);
    rect(width / 2 - 40, gY - 10, 80, 10); // Launchpad
  }
}

function drawRocket() {
  push();
  translate(rocketX, rocketY);
  rotate(radians(angle));

  colorMode(HSB);
  fill(rocketColor, 80, 250);
  stroke(255);
  rect(-12, -20, 24, 50, 3); 

 
  fill(0, 80, 90);
  if (isRoundNose) arc(0, -20, 24, 30, PI, TWO_PI);
  else triangle(-12, -20, 12, -20, 0, -45);

  colorMode(RGB);
  pop();
}

function addParticles() {
  flames.push({ x: rocketX, y: rocketY + 30, size: random(10, 18), alpha: 255 });
  smokes.push({ x: rocketX + random(-5, 5), y: rocketY + 35, size: random(12, 22), alpha: 200 });
  if (frameCount % 5 === 0) playSound(100 + random(50), 'sawtooth');
}

function updateParticles() {
  noStroke();
  // Smoke
  for (let i = smokes.length - 1; i >= 0; i--) {
    let s = smokes[i];
    s.y += 2; s.alpha -= 5;
    fill(200, s.alpha);
    ellipse(s.x, s.y, s.size);
    if (s.alpha <= 0) smokes.splice(i, 1);
  }
  // Flame
  for (let i = flames.length - 1; i >= 0; i--) {
    let f = flames[i];
    f.y += 3; f.alpha -= 15;
    fill(255, 140, 0, f.alpha);
    ellipse(f.x, f.y, f.size);
    if (f.alpha <= 0) flames.splice(i, 1);
  }
}

function spawnObstacles() {
  if (frameCount % 45 === 0) {
    obstacles.push({ x: random(30, width - 30), y: -20, size: random(20, 35), speed: random(2, 10) });
  }
}

function updateObstacles() {
  for (let i = obstacles.length - 1; i >= 0; i--) {
    let o = obstacles[i];
    if (state === 'FLYING') o.y += o.speed + speed * 0.3;

    fill(140, 120, 100);
    stroke(80);
    ellipse(o.x, o.y, o.size);

  
    if (state === 'FLYING' && dist(rocketX, rocketY, o.x, o.y) < o.size / 2 + 12) {
      state = 'UNSUCCESSFUL';
      playSound(80, 'square');
    }
    if (o.y > height + 40) obstacles.splice(i, 1);
  }
}

function drawHUD() {
  fill(0, 180);
  rect(10, height - 75, 200, 65, 5);
  fill(255);
  noStroke();
  textSize(12);
  textAlign(LEFT, TOP);
  text(`Altitude : ${floor(altitude)} / ${MAX_ALTITUDE} m`, 20, height - 68);
  text(`Speed    : ${speed.toFixed(1)} m/s`, 20, height - 52);
  text(`Status   : ${state}`, 20, height - 36);
}

function drawStatusScreen() {
  fill(0, 200);
  rect(50, 50, width, height);
  textAlign(CENTER, CENTER);
  textSize(28);

  if (state === 'UNSUCCESSFUL') {
    fill(255, 60, 60);
    text("Mission Unsuccessful", width / 2, height / 2 - 10);
  } else if (state === 'COMPLETE') {
    fill(160, 255, 100);
    text("Mission Complete", width / 2, height / 2 - 10);
  }

  fill(200);
  textSize(14);
  text("Press 'R' to Reset", width / 2, height / 2 + 30);
}


function initAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playSound(freq, type) {
  if (!audioCtx) return;
  let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
  osc.connect(gain); gain.connect(audioCtx.destination);
  osc.start(); osc.stop(audioCtx.currentTime + 0.15);
}