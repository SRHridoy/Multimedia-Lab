/* ============================================================
   Q23: AUDIO-REACTIVE VISUALIZATION USING MICROPHONE INPUT
   ------------------------------------------------------------
   Uses p5.AudioIn (microphone) + p5.FFT (Fast Fourier Transform)
   to analyze incoming sound and draw a live frequency spectrum.

   NOTE: The browser will ask for MICROPHONE PERMISSION.
   Click the canvas first (browsers require a user gesture
   before allowing microphone/audio access).
   ============================================================ */

let mic;   // microphone input
let fft;   // frequency analyzer
let started = false;

function setup() {
  createCanvas(600, 400);

  mic = new p5.AudioIn();  // create microphone input object
  fft = new p5.FFT();       // create FFT analyzer
  fft.setInput(mic);         // tell FFT to analyze the mic's signal
}

function draw() {
  background(15);

  fill(255);
  textSize(16);
  if (!started) {
    // Instructions shown until the user clicks to start the mic
    textAlign(CENTER, CENTER);
    text("Click anywhere to enable your microphone", width / 2, height / 2);
    textAlign(LEFT, BASELINE);
    return;
  }

  // ---------- Get the current frequency spectrum ----------
  // spectrum is an array of 256 values (0-255), one per frequency bin
  let spectrum = fft.analyze();

  noStroke();
  fill(0, 220, 255);
  let barWidth = width / spectrum.length;

  // ---------- Draw one bar per frequency bin ----------
  for (let i = 0; i < spectrum.length; i++) {
    let barHeight = map(spectrum[i], 0, 255, 0, height);
    rect(i * barWidth, height - barHeight, barWidth, barHeight);
  }

  // ---------- Also show overall volume level ----------
  let level = mic.getLevel(); // 0.0 - 1.0
  fill(255);
  textSize(14);
  text("Mic level: " + nf(level, 1, 3), 10, 20);
}

function mousePressed() {
  if (!started) {
    userStartAudio();       // resume/enable the audio context
    mic.start();             // ask for mic permission & start listening
    started = true;
  }
}
