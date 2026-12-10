// ==========================================
// OUR REAL MEMORIES & PHOTOS DATA
// ==========================================
const MEMORIES = [
  {
    image: "assets/couple-ninaikkaliyae.png",
    title: "Ninaikkaliyae... Where Our Story Began",
    story: "Who knew that through our friend Dharsha in college, an introvert like you would slowly open your heart to me? From those final-year talks to holding your hand for those unforgettable few minutes on the bus—I never imagined how deeply you would become my entire world."
  },
  {
    image: "assets/jayasri-traditional.png",
    title: "Grace Beyond Words",
    story: "Every time I see you dressed in traditional silk and jasmine, my heart skips just like the very first time. You carry a quiet dignity and beauty that makes me fall in love with you all over again, Jayasri."
  },
  {
    image: "assets/jayasri-beach.png",
    title: "Chennai Waves & Endless Night Calls",
    story: "When college ended and life took me to Madurai and you to Chennai, the distance only proved how inseparable our hearts were. Every night we talked until sleep found us—until the night you asked me if I loved you, and my 'Yes' sealed our forever."
  },
  {
    image: "assets/jayasri-temple.png",
    title: "Prayers & Blessings Together",
    story: "Walking beside you with gratitude in my heart is my greatest blessing. Every prayer I whispered back then was for a life with you—and today, calling you my wife is every dream answered."
  },
  {
    image: "assets/jayasri-smile.png",
    title: "My Favorite Everyday View",
    story: "No fancy filter, no special occasion—just your pure, gentle smile that melts away every stress of my day. This smile is the peace I come home to."
  },
  {
    image: "assets/jayasri-park.png",
    title: "Simple Days, Pure Happiness",
    story: "With you, even the simplest outing turns into a memory I carry forever. You don't need grand stages to shine—your presence alone lights up every place we go."
  },
  {
    image: "assets/jayasri-butterfly.png",
    title: "Softness & Warmth",
    story: "To the world you may be quiet and reserved, but to me you are the warmest, kindest, most loving soul I have ever known. Thank you for letting me see the real you."
  },
  {
    image: "assets/jayasri-night-call.png",
    title: "9:53 PM — Our Nightly Ritual",
    story: "Late-night video calls where words aren't even needed—just seeing your sleepy eyes on the screen before saying goodnight. From college nights to Madurai–Chennai calls, till today, you are the only one in my whole life."
  }
];

// ==========================================
// SLIDE PRESENTATION ENGINE
// ==========================================
const slides = Array.from(document.querySelectorAll(".slide"));
const dotsContainer = document.getElementById("progressDots");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const slideCounter = document.getElementById("slideCounter");
let currentSlide = 0;

slides.forEach((slide, idx) => {
  const dot = document.createElement("button");
  dot.className = "dot" + (idx === 0 ? " active" : "");
  dot.title = slide.dataset.title || `Slide ${idx + 1}`;
  dot.addEventListener("click", () => goToSlide(idx));
  dotsContainer.appendChild(dot);
});

function updateSlideUI() {
  slides.forEach((slide, idx) => {
    slide.classList.toggle("active", idx === currentSlide);
    if (idx === currentSlide) slide.scrollTop = 0;
  });
  const dots = dotsContainer.querySelectorAll(".dot");
  dots.forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentSlide);
  });
  prevBtn.disabled = currentSlide === 0;
  nextBtn.disabled = currentSlide === slides.length - 1;
  slideCounter.textContent = `${currentSlide + 1} / ${slides.length}`;
}

function goToSlide(index) {
  if (index < 0 || index >= slides.length) return;
  currentSlide = index;
  updateSlideUI();
}

function nextSlide() {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    updateSlideUI();
  }
}

function prevSlide() {
  if (currentSlide > 0) {
    currentSlide--;
    updateSlideUI();
  }
}

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (!document.getElementById("memoryModal").classList.contains("hidden")) {
    if (e.key === "Escape") closeMemoryModal(e, true);
    return;
  }
  if (e.key === "ArrowRight") nextSlide();
  if (e.key === "ArrowLeft") prevSlide();
});

// Touch swipe navigation
let touchStartX = 0;
document.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 55) {
    if (diff < 0) nextSlide();
    else prevSlide();
  }
}, { passive: true });

updateSlideUI();

// ==========================================
// INTERACTIVE LOVE LETTER & PHOTO MODALS
// ==========================================
function toggleLetter() {
  const card = document.getElementById("envelopeCard");
  card.classList.toggle("open");
  if (card.classList.contains("open")) {
    spawnHearts(16);
  }
}

function openMemoryModal(idx) {
  const mem = MEMORIES[idx];
  if (!mem) return;
  document.getElementById("modalImage").src = mem.image;
  document.getElementById("modalTitle").textContent = mem.title;
  document.getElementById("modalStory").textContent = mem.story;
  document.getElementById("memoryModal").classList.remove("hidden");
}

function closeMemoryModal(e, force = false) {
  if (force || e.target.id === "memoryModal") {
    document.getElementById("memoryModal").classList.add("hidden");
  }
}

// ==========================================
// INTERACTIVE BIRTHDAY CAKE & CONFETTI
// ==========================================
let candleBlown = false;

function blowOutCandle() {
  if (candleBlown) return;
  candleBlown = true;
  document.getElementById("candleFlame").classList.add("out");
  document.getElementById("wishInstruction").textContent = "Your wish has been sent to the stars, Jayasri! ✨";
  document.getElementById("giftReveal").classList.remove("hidden");
  launchConfettiBurst();
  playBirthdayMelody();
}

// ==========================================
// PARTICLE CANVAS (FLOATING HEARTS & CONFETTI)
// ==========================================
const canvas = document.getElementById("celebrationCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function spawnHearts(count = 10) {
  const colors = ["#b83b5e", "#e07a94", "#f28482", "#c59b5f"];
  for (let i = 0; i < count; i++) {
    particles.push({
      type: "heart",
      x: Math.random() * canvas.width,
      y: canvas.height + 20,
      size: 10 + Math.random() * 12,
      vx: (Math.random() - 0.5) * 1.5,
      vy: -(1.5 + Math.random() * 2.5),
      alpha: 1,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function launchConfettiBurst() {
  const colors = ["#b83b5e", "#f6bd60", "#f28482", "#84a59d", "#c59b5f", "#ff758f"];
  for (let i = 0; i < 130; i++) {
    particles.push({
      type: "confetti",
      x: canvas.width / 2,
      y: canvas.height / 2,
      size: 6 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.7) * 14,
      gravity: 0.25,
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10,
      alpha: 1,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function drawHeart(x, y, size, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(x, y + topCurveHeight);
  ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
  ctx.bezierCurveTo(x - size / 2, y + (size + topCurveHeight) / 2, x, y + (size + topCurveHeight) / 1.4, x, y + size);
  ctx.bezierCurveTo(x, y + (size + topCurveHeight) / 1.4, x + size / 2, y + (size + topCurveHeight) / 2, x + size / 2, y + topCurveHeight);
  ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
  ctx.fill();
  ctx.restore();
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    if (p.type === "heart") {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.004;
      drawHeart(p.x, p.y, p.size, p.color, Math.max(0, p.alpha));
    } else {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rotation += p.vRot;
      p.alpha -= 0.008;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    }
    if (p.alpha <= 0 || p.y > canvas.height + 50) {
      particles.splice(i, 1);
    }
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

setInterval(() => {
  if (particles.length < 35) spawnHearts(2);
}, 2500);

// ==========================================
// WEB AUDIO API "HAPPY BIRTHDAY" MUSIC BOX
// ==========================================
let audioCtx = null;
let isPlayingTune = false;

const musicBtn = document.getElementById("musicBtn");
musicBtn.addEventListener("click", () => {
  if (!isPlayingTune) playBirthdayMelody();
});

function playBirthdayMelody() {
  if (isPlayingTune) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === "suspended") audioCtx.resume();

  isPlayingTune = true;
  musicBtn.classList.add("playing");
  musicBtn.querySelector(".music-text").textContent = "Playing Tune...";

  const notes = [
    [261.63, 0.3], [261.63, 0.3], [293.66, 0.6], [261.63, 0.6], [349.23, 0.6], [329.63, 1.0],
    [261.63, 0.3], [261.63, 0.3], [293.66, 0.6], [261.63, 0.6], [392.00, 0.6], [349.23, 1.0],
    [261.63, 0.3], [261.63, 0.3], [523.25, 0.6], [440.00, 0.6], [349.23, 0.6], [329.63, 0.6], [293.66, 1.0],
    [466.16, 0.3], [466.16, 0.3], [440.00, 0.6], [349.23, 0.6], [392.00, 0.6], [349.23, 1.2]
  ];

  let time = audioCtx.currentTime + 0.05;
  notes.forEach(([freq, dur]) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(0.18, time + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur * 0.95);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(time);
    osc.stop(time + dur);
    time += dur;
  });

  const totalDuration = notes.reduce((acc, [, d]) => acc + d, 0) * 1000;
  setTimeout(() => {
    isPlayingTune = false;
    musicBtn.classList.remove("playing");
    musicBtn.querySelector(".music-text").textContent = "Play Birthday Tune";
  }, totalDuration);
}
