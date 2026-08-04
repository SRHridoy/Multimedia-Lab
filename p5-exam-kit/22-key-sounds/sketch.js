/* ============================================================
   Q22: PLAY DIFFERENT SOUNDS ON KEY PRESS
   ------------------------------------------------------------
   Uses p5.sound's Oscillator to SYNTHESIZE tones directly in the
   browser (no external .mp3/.wav files needed -> works fully
   offline). Different keys play different musical notes/pitches.
   Requires: p5.sound.min.js (already linked in index.html)
   ============================================================ */

let osc;                 // a single oscillator we reuse for all notes
let activeKeyLabel = ""; // shows which key/note is currently playing

// Map specific keys to musical frequencies (in Hz)
let keyNotes = {
  "A": 261.63, // C4
  "S": 293.66, // D4
  "D": 329.63, // E4
  "F": 349.23, // F4
  "G": 392.00, // G4
  "H": 440.00, // A4
  "J": 493.88  // B4
};

function setup() {
  createCanvas(600, 400);

  osc = new p5.Oscillator("sine"); // create a sine-wave tone generator
  osc.amp(0);   // start silent
  osc.start();  // oscillator is always running; we control volume/pitch
}

function draw() {
  background(30);

  fill(255);
  textSize(16);
  text("Press keys A S D F G H J to play different notes", 20, 30);
  text("Now playing: " + (activeKeyLabel || "-"), 20, 60);

  // Draw a little piano-key style guide
  let keys = Object.keys(keyNotes);
  let keyW = width / keys.length;
  for (let i = 0; i < keys.length; i++) {
    let isActive = keys[i] === activeKeyLabel;
    fill(isActive ? color(0, 220, 255) : color(80));
    stroke(255);
    rect(i * keyW, 200, keyW - 4, 150);
    fill(255);
    noStroke();
    textAlign(CENTER);
    text(keys[i], i * keyW + keyW / 2, 290);
    textAlign(LEFT);
  }
}

// ---------- Fires once every time ANY key is pressed ----------
function keyPressed() {
  userStartAudio(); // required by browsers: (re)start audio on user gesture

  let k = key.toUpperCase();
  if (keyNotes[k] !== undefined) {
    osc.freq(keyNotes[k]); // set pitch for this key
    osc.amp(0.5, 0.02);     // quickly fade volume up (attack)
    activeKeyLabel = k;
  }
}

// ---------- Fires when the key is released -> stop the note ----------
function keyReleased() {
  osc.amp(0, 0.2); // fade volume back down (release)
  activeKeyLabel = "";
}
