# p5.js Exam Practice Kit (100% Offline)

এই ফোল্ডারে তোমার exam syllabus এর ২৭টা প্রশ্নের জন্য আলাদা আলাদা, ভালোভাবে
কমেন্ট করা p5.js sketch আছে, প্লাস bonus হিসেবে আগের exam এর "Solar System"
project। প্রতিটা folder এ একটা `index.html` আর `sketch.js` আছে — সরাসরি
`index.html` ফাইলে ডাবল-ক্লিক করলেই browser এ খুলে যাবে, **কোনো ইন্টারনেট
লাগবে না** কারণ p5.js লাইব্রেরি (`p5.min.js` এবং `p5.sound.min.js`) এই
ফোল্ডারেই লোকালি রাখা আছে।

## Folder Structure
```
p5-exam-kit/
├── p5.min.js              <- p5.js core library (offline)
├── p5.sound.min.js        <- p5.js sound library (offline, শুধু ২২-২৪ নং লাগে)
├── style.css               <- shared css (canvas center করে রাখে)
├── 00-blank-template/      <- exam এ নতুন প্রশ্নের জন্য blank starter
├── 01-basic-shapes/
├── 02-scene-multiple-shapes/
├── 03-mouse-coordinates/
├── 04-continuous-motion/
├── 05-bouncing-ball/
├── 06-size-color-change/
├── 07-multiple-moving-objects/
├── 08-translation/
├── 09-rotation/
├── 10-scaling/
├── 11-combined-transform/
├── 12-interactive-transform/
├── 13-follow-mouse/
├── 14-mouse-click-color-size/
├── 15-keyboard-movement/
├── 16-ui-slider-button/
├── 17-particle-system/
├── 18-glow-pulse/
├── 19-gravity-falling/
├── 20-bounce-friction/
├── 21-explosion/
├── 22-key-sounds/
├── 23-mic-audio-reactive/
├── 24-sound-intensity-animation/
├── 25-catch-game/
├── 26-pong-game/
├── 27-shooting-game/
└── 28-solar-system/        <- bonus: আগের বার exam এ যা দিয়েছিল
```

## কিভাবে Offline চালাবে

1. পুরো `p5-exam-kit` ফোল্ডারটা একটা pendrive/laptop এ নিয়ে যাও (এখনই, ইন্টারনেট
   থাকতে থাকতে ডাউনলোড করে রাখো)।
2. Exam হলে যেকোনো folder এর `index.html` ফাইলে ডাবল ক্লিক করলেই সেটা browser এ
   খুলে যাবে, চলবে। internet লাগবে না, কারণ `p5.min.js` local ফাইল থেকে load হয়।
3. তোমার নিজের কোড লিখতে চাইলে `00-blank-template/sketch.js` ফাইলটা কপি করে
   নতুন প্রশ্নের answer লেখা শুরু করো — structure (setup/draw) আগে থেকেই আছে।
4. প্রতিটা `sketch.js` কে Notepad, VS Code, বা যেকোনো text editor দিয়ে খুলে
   এডিট করা যাবে — শুধু ফাইল সেভ করে browser এ refresh (F5) দিলেই change দেখা যাবে।

## Template (নতুন প্রশ্নের জন্য নিজে বানাতে হলে)

**index.html** (কোনো folder এর ভেতরে রাখো, পাশে অবশ্যই `p5.min.js` লাগবে):
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>My Sketch</title>
  <link rel="stylesheet" href="../style.css">
  <script src="../p5.min.js"></script>
</head>
<body>
  <script src="sketch.js"></script>
</body>
</html>
```

**sketch.js**:
```js
function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(220);
  // তোমার কোড এখানে
}
```

## Sound লাগলে (Q22-Q24)

Sound wala sketch গুলাতে extra script tag লাগে:
```html
<script src="../p5.min.js"></script>
<script src="../p5.sound.min.js"></script>
```
এই ৩টা sketch **external mp3/wav file ছাড়াই** কাজ করে — `p5.Oscillator` দিয়ে
সরাসরি browser এ শব্দ generate করা হয়েছে (key-sounds), এবং `p5.AudioIn` +
`p5.FFT`/`p5.Amplitude` দিয়ে laptop এর নিজের microphone ব্যবহার করা হয়েছে
(mic-audio-reactive, sound-intensity)। Microphone permission চাইবে — click
করে allow দিতে হবে (browser security requirement, internet না)।

## Important Notes for Exam

- প্রতিটা sketch.js এ প্রচুর comment দেওয়া আছে — কোন লাইন কী কাজ করে বুঝে
  বুঝে পড়ে যাও, শুধু মুখস্থ কোরো না। exam এ variable/shape নাম বদলে দিলে বা
  ছোট প্রশ্ন থাকলেও সমস্যা হবে না।
- সব সংখ্যা (position, size, speed) দরকার হলে বদলে নিজের মতো try করতে পারো।
- `createCanvas(600, 400)` সাইজ চাইলে বদলানো যায় — exam এ specific সাইজ চাইলে
  সেটাই বসাও।
- এগুলো শেখার জন্য দেওয়া — exam এর আগে নিজে একবার প্রতিটা sketch হাতে চালিয়ে,
  ছোট ছোট বদল করে (রং বদলানো, স্পিড বদলানো) practice করে নিলে সবচেয়ে ভালো হবে।
