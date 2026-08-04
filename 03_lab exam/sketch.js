// Minimal Rocket Launch Simulation
let rocket, obstacles = [], particles = [], bgStars = [];
let state = 'pad';
let maxThrust = 8, destY = 80;
let audioCtx = null;

function setup() {
    let host = document.getElementById('canvasHost');
    let c = createCanvas(700, 700);
    c.parent(host);

    rocket = { x: 350, y: 580, vx: 0, vy: 0, angle: -PI / 2,
               bodyColor: '#e2e8f0', shape: 'classic' };
    for (let i = 0; i < 80; i++)
        bgStars.push({ x: random(width), y: random(0, 400), s: random(1, 2) });

    // Hook HTML controls
    document.getElementById('btnLaunch').onclick = launch;
    document.getElementById('btnReset').onclick  = resetSim;
    document.getElementById('selColor').onchange = e => rocket.bodyColor = e.target.value;
    document.getElementById('selShape').onchange = e => rocket.shape = e.target.value;
    document.getElementById('rngThrust').oninput = e => {
        maxThrust = parseFloat(e.target.value);
        document.getElementById('lblThrust').textContent = maxThrust;
    };
}

function launch() {
    if (state === 'pad') { state = 'flying'; playBeep(200, 0.3); }
}
function resetSim() {
    state = 'pad';
    rocket = { x: 350, y: 580, vx: 0, vy: 0, angle: -PI / 2,
               bodyColor: document.getElementById('selColor').value,
               shape: document.getElementById('selShape').value };
    obstacles = []; particles = [];
}

function playBeep(freq, dur) {
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        let o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.connect(g); g.connect(audioCtx.destination);
        o.frequency.value = freq; g.gain.value = 0.08;
        o.start(); o.stop(audioCtx.currentTime + dur);
    } catch (e) {}
}

function keyPressed() {
    if (key === ' ') launch();
    if (key === 'r' || key === 'R') resetSim();
    if (state === 'flying') {
        if (keyCode === LEFT_ARROW)  rocket.angle -= 0.08;
        if (keyCode === RIGHT_ARROW) rocket.angle += 0.08;
    }
}

function draw() {
    // Sky gradient
    for (let y = 0; y < height; y++) {
        let t = y / height;
        stroke(lerpColor(color(10, 25, 60), color(80, 130, 220), t * 0.5));
        line(0, y, width, y);
    }
    noStroke(); fill(255, 200);
    for (let s of bgStars) circle(s.x, s.y, s.s);

    // Ground
    noStroke(); fill(60, 80, 50);
    rect(0, 620, width, 80);
    fill(40, 60, 35); rect(0, 620, width, 6);

    if (state !== 'done') {
        fill(90, 90, 100); rect(330, 600, 40, 25);
    }

    // Spawn
    if (random() < 0.015 && state === 'flying')
        obstacles.push({ x: random(50, width - 50), y: rocket.y - random(150, 300), r: random(20, 35) });

    if (state === 'flying') {
        let fx = rocket.x - cos(rocket.angle) * 30;
        let fy = rocket.y - sin(rocket.angle) * 30;
        for (let i = 0; i < 3; i++)
            particles.push({ x: fx, y: fy, vx: random(-1, 1), vy: random(-1, 1),
                             life: 30, type: random() < 0.5 ? 'flame' : 'smoke' });
    }

    // Physics
    if (state === 'flying') {
        rocket.vx += cos(rocket.angle) * maxThrust * 0.04;
        rocket.vy += sin(rocket.angle) * maxThrust * 0.04;
        rocket.vx *= 0.99; rocket.vy *= 0.99;
        rocket.x += rocket.vx; rocket.y += rocket.vy;
        if (mouseIsPressed)
            rocket.angle = atan2(mouseY - rocket.y, mouseX - rocket.x);
        if (random() < 0.05) playBeep(80 + random(20), 0.05);

        for (let o of obstacles)
            if (dist(rocket.x, rocket.y, o.x, o.y) < o.r + 15) { state = 'failed'; playBeep(120, 0.5); break; }
        if (rocket.x < 10 || rocket.x > width - 10) { state = 'failed'; playBeep(120, 0.5); }
        if (rocket.y < destY) { state = 'done'; playBeep(600, 0.4); }
    }

    // Obstacles
    for (let o of obstacles) {
        fill(180, 140, 90); stroke(80, 50, 20); strokeWeight(2);
        ellipse(o.x, o.y, o.r * 2); noStroke();
        fill(255, 230, 180); ellipse(o.x - o.r / 3, o.y - o.r / 3, o.r / 2);
    }

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
        let p = particles[i];
        if (p.type === 'flame') fill(255, random(150, 220), 0, map(p.life, 0, 30, 0, 255));
        else fill(180, 180, 180, map(p.life, 0, 30, 0, 200));
        noStroke(); circle(p.x, p.y, 8);
        p.x += p.vx; p.y += p.vy; p.life--;
        if (p.life <= 0) particles.splice(i, 1);
    }

    // Rocket
    push();
    translate(rocket.x, rocket.y);
    rotate(rocket.angle + PI / 2);
    let s = rocket.shape === 'slim' ? 0.7 : rocket.shape === 'wide' ? 1.3 : 1;
    noStroke();
    fill(rocket.bodyColor);
    if (rocket.shape === 'wide') ellipse(0, 0, 50 * s, 90 * s);
    else rect(-12 * s, -30, 24 * s, 60, 8);
    fill('#ef4444');
    triangle(-12 * s, -30, 12 * s, -30, 0, -55 * s);
    fill(56, 189, 248); circle(0, -10, 10 * s);
    fill('#b91c1c');
    triangle(-12 * s, 20, -28 * s, 35, -12 * s, 30);
    triangle(12 * s, 20, 28 * s, 35, 12 * s, 30);
    pop();

    // HUD
    noStroke(); fill(255, 255, 255, 220);
    textSize(14); textAlign(LEFT);
    let speed = sqrt(rocket.vx * rocket.vx + rocket.vy * rocket.vy);
    let altitude = max(0, Math.round(620 - rocket.y));
    text('Altitude: ' + altitude + ' m', 10, height - 60);
    text('Speed: ' + speed.toFixed(2), 10, height - 40);
    text('Status: ' + state.toUpperCase(), 10, height - 20);

    textAlign(CENTER); textSize(28);
    if (state === 'done')   { fill(80, 220, 120); text('Mission Complete',     width / 2, 100); }
    if (state === 'failed') { fill(255, 80, 80);  text('Mission Unsuccessful', width / 2, 100); }
}
