/* ================================================================
   BIRTHDAY QUEST — script.js
   All interactivity: loading screen, quest flow, confetti,
   balloons, typewriter, countdown, music, gallery, video modal.
   ================================================================ */

/* ── 1. CONFIGURATION ─────────────────────────────────────────── */

/**
 * QUESTIONS ARRAY
 * Each object defines one step in the quest.
 * Swap in your own questions, answers, messages, and image URLs.
 */
const QUESTIONS = [
  {
    text: "🌈 What is your favorite color?",
    choices: ["💜 Purple / Violet", "🩷 Pink / Rose", "💙 Blue / Teal", "💛 Yellow / Gold"],
    reward: {
      badge: "🎨",
      title: "A Colorful Memory Unlocked!",
      message:
        "Every color you love is a reflection of your bright, vivid personality. " +
        "The world is so much more beautiful because you're in it.",
      imgSrc: "https://picsum.photos/seed/color/800/450",
      imgAlt: "Colorful memory",
    },
  },
  {
    text: "🍰 Choose your favorite birthday dessert!",
    choices: ["🎂 Classic Layer Cake", "🍦 Ice Cream Sundae", "🍩 Chocolate Donuts", "🧁 Decorated Cupcakes"],
    reward: {
      badge: "🍰",
      title: "A Sweet Memory Unlocked!",
      message:
        "Life with you has always been sweet — from lazy weekend brunches " +
        "to surprise treats, every moment feels like a celebration.",
      imgSrc: "https://picsum.photos/seed/dessert/800/450",
      imgAlt: "Sweet memory",
    },
  },
  {
    text: "✨ Which activity makes you happiest?",
    choices: ["🎵 Dancing & Music", "🌿 Being in Nature", "🎮 Games & Adventures", "🎨 Creating & Art"],
    reward: {
      badge: "✨",
      title: "A Joyful Memory Unlocked!",
      message:
        "Your joy is contagious and your enthusiasm lights up every room. " +
        "Watching you do the things you love is one of life's great privileges.",
      imgSrc: "https://picsum.photos/seed/joy/800/450",
      imgAlt: "Joyful memory",
    },
  },
];

/**
 * FINAL MESSAGE
 * The typewriter text shown on the surprise screen.
 * Swap this for your personal message.
 */
const BIRTHDAY_MESSAGE =
  "From the very first day we met, you've made every ordinary moment feel extraordinary. " +
  "Your kindness, laughter, and spirit are gifts to everyone around you. " +
  "Today is all about YOU — and you deserve every single wish that comes true. " +
  "Happy Birthday, superstar! 🌟";

/**
 * FRIENDSHIP START DATE (placeholder)
 * Change to the real date your friendship began: "YYYY-MM-DD"
 */
const FRIENDSHIP_START = "2019-06-20";

/**
 * GALLERY IMAGES
 * Replace these with real photo URLs or local paths.
 */
const GALLERY_ITEMS = [
  { src: "https://picsum.photos/seed/mem1/400/400", caption: "That summer day 🌞" },
  { src: "https://picsum.photos/seed/mem2/400/400", caption: "Concert night 🎶" },
  { src: "https://picsum.photos/seed/mem3/400/400", caption: "Road trip vibes 🚗" },
  { src: "https://picsum.photos/seed/mem4/400/400", caption: "Birthday 2023 🎉" },
  { src: "https://picsum.photos/seed/mem5/400/400", caption: "Beach weekend 🌊" },
  { src: "https://picsum.photos/seed/mem6/400/400", caption: "Cozy winter ❄️" },
];

/* ── 2. STATE ─────────────────────────────────────────────────── */

let currentQuestionIndex = 0;  // tracks which question we're on
let questStarted = false;       // whether the quest has begun

/* ── 3. DOM REFERENCES ────────────────────────────────────────── */

const loadingScreen    = document.getElementById("loading-screen");
const loaderFill       = document.getElementById("loader-fill");
const balloonsContainer= document.getElementById("balloons-container");
const progressWrap     = document.getElementById("progress-wrap");
const progressBar      = document.getElementById("progress-bar");
const progressLabel    = document.getElementById("progress-label");
const confettiCanvas   = document.getElementById("confetti-canvas");

// Screens
const screenLanding  = document.getElementById("screen-landing");
const screenQuestion = document.getElementById("screen-question");
const screenFinal    = document.getElementById("screen-final");

// Landing
const btnStart = document.getElementById("btn-start");

// Question elements
const qNumber    = document.getElementById("q-number");
const qText      = document.getElementById("q-text");
const qChoices   = document.getElementById("q-choices");
const questionCard = document.getElementById("question-card");
const rewardCard  = document.getElementById("reward-card");
const rewardBadge = document.getElementById("reward-badge");
const rewardTitle = document.getElementById("reward-title");
const rewardMsg   = document.getElementById("reward-msg");
const rewardImg   = document.getElementById("reward-img");
const btnNext     = document.getElementById("btn-next");

// Final screen
const typewriterEl   = document.getElementById("typewriter-text");
const cntYears       = document.getElementById("cnt-years");
const cntMonths      = document.getElementById("cnt-months");
const cntDays        = document.getElementById("cnt-days");
const gallery        = document.getElementById("gallery");
const btnVideo       = document.getElementById("btn-video");
const videoModal     = document.getElementById("video-modal");
const btnCloseVideo  = document.getElementById("btn-close-video");
const birthdayVideo  = document.getElementById("birthday-video");
const btnReplay      = document.getElementById("btn-replay");

// Music
const bgMusic      = document.getElementById("bg-music");
const btnPlay      = document.getElementById("btn-play");
const btnPause     = document.getElementById("btn-pause");
const volumeSlider = document.getElementById("volume-slider");

/* ── 4. LOADING SCREEN ────────────────────────────────────────── */

/**
 * Simulates a loading bar fill over ~1.8 seconds,
 * then fades out the loading screen.
 */
function runLoadingScreen() {
  let progress = 0;
  const tick = setInterval(() => {
    progress += Math.random() * 12 + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(tick);
      // Short delay then fade out
      setTimeout(() => {
        loadingScreen.classList.add("fade-out");
        // Remove from DOM after transition
        loadingScreen.addEventListener("transitionend", () => {
          loadingScreen.remove();
        }, { once: true });
      }, 400);
    }
    loaderFill.style.width = progress + "%";
  }, 100);
}

/* ── 5. BALLOONS ──────────────────────────────────────────────── */

const BALLOON_EMOJIS = ["🎈", "🎀", "🎁", "⭐", "🌸", "💜", "💙", "🩷"];

/**
 * Creates a single balloon element and appends it to the container.
 * Each balloon has randomised position, size, animation speed, and emoji.
 */
function spawnBalloon() {
  const el = document.createElement("div");
  el.className = "balloon";
  el.setAttribute("aria-hidden", "true");
  el.textContent = BALLOON_EMOJIS[Math.floor(Math.random() * BALLOON_EMOJIS.length)];

  const size  = 1.6 + Math.random() * 1.8;    // rem
  const left  = Math.random() * 100;            // %
  const delay = Math.random() * 8;              // s
  const dur   = 9 + Math.random() * 10;         // s

  el.style.cssText = `
    left: ${left}%;
    font-size: ${size}rem;
    animation-duration: ${dur}s;
    animation-delay: ${delay}s;
    opacity: 0;
  `;

  balloonsContainer.appendChild(el);

  // Remove after two cycles to avoid DOM bloat
  setTimeout(() => el.remove(), (dur + delay) * 2 * 1000);
}

/** Spawns balloons on an interval. */
function startBalloons() {
  spawnBalloon();
  setInterval(spawnBalloon, 1800);
}

/* ── 6. SCREEN TRANSITIONS ────────────────────────────────────── */

const ALL_SCREENS = [screenLanding, screenQuestion, screenFinal];

/**
 * Hides all screens then shows the requested one with animation.
 * @param {HTMLElement} target – the screen to show
 */
function showScreen(target) {
  ALL_SCREENS.forEach(s => {
    s.classList.remove("active");
    s.style.display = "";
  });
  target.classList.add("active");
}

/* ── 7. PROGRESS BAR ──────────────────────────────────────────── */

/**
 * Updates the progress bar width and label.
 * @param {number} completed – questions answered so far
 * @param {number} total     – total questions
 */
function updateProgress(completed, total) {
  progressWrap.classList.add("visible");
  const pct = (completed / total) * 100;
  progressBar.style.width = pct + "%";
  progressLabel.textContent = `${completed} / ${total}`;
}

/* ── 8. QUEST FLOW ────────────────────────────────────────────── */

/** Renders the current question into the question card. */
function renderQuestion() {
  const q = QUESTIONS[currentQuestionIndex];

  // Update number label
  qNumber.textContent = `Question ${currentQuestionIndex + 1} of ${QUESTIONS.length}`;
  // Update question text
  qText.textContent = q.text;

  // Build choice buttons
  qChoices.innerHTML = "";
  q.choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choice;
    btn.setAttribute("aria-label", choice);

    // Small stagger delay for entrance
    btn.style.animationDelay = `${i * 0.08}s`;
    btn.addEventListener("click", () => handleAnswer(btn));
    qChoices.appendChild(btn);
  });

  // Make sure question card is visible, reward card is hidden
  questionCard.classList.remove("hidden");
  rewardCard.classList.add("hidden");

  // Scroll to top of card on mobile
  questionCard.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * Called when the user picks an answer.
 * Marks the selected choice visually, then reveals the reward card.
 * @param {HTMLButtonElement} selectedBtn
 */
function handleAnswer(selectedBtn) {
  // Disable all choices to prevent double-taps
  qChoices.querySelectorAll(".choice-btn").forEach(b => {
    b.disabled = true;
    b.style.pointerEvents = "none";
  });
  selectedBtn.classList.add("selected");

  // Wait a moment, then slide the question card away and show reward
  setTimeout(() => {
    questionCard.classList.add("hidden");
    showReward(QUESTIONS[currentQuestionIndex].reward);
  }, 500);
}

/**
 * Populates and reveals the reward card.
 * @param {object} reward – from the questions config
 */
function showReward(reward) {
  rewardBadge.textContent = reward.badge;
  rewardTitle.textContent = reward.title;
  rewardMsg.textContent   = reward.message;
  rewardImg.src           = reward.imgSrc;
  rewardImg.alt           = reward.imgAlt;

  rewardCard.classList.remove("hidden");

  // Update progress after answering
  updateProgress(currentQuestionIndex + 1, QUESTIONS.length);

  rewardCard.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Advances to the next question or the final screen. */
function advanceQuest() {
  currentQuestionIndex++;

  if (currentQuestionIndex < QUESTIONS.length) {
    rewardCard.classList.add("hidden");
    renderQuestion();
  } else {
    // All questions done — show the finale!
    showFinalScreen();
  }
}

/* ── 9. FINAL SURPRISE SCREEN ─────────────────────────────────── */

/** Transitions to the final screen and kicks off all finale effects. */
function showFinalScreen() {
  showScreen(screenFinal);
  progressWrap.classList.remove("visible");

  buildGallery();
  computeFriendshipCountdown();

  // Slight delay before launching confetti & typewriter
  setTimeout(() => {
    launchConfetti();
    startTypewriter(BIRTHDAY_MESSAGE, typewriterEl);
  }, 400);
}

/** Generates gallery items from GALLERY_ITEMS config. */
function buildGallery() {
  gallery.innerHTML = "";
  GALLERY_ITEMS.forEach(item => {
    const wrapper = document.createElement("div");
    wrapper.className = "gallery-item";

    const img = document.createElement("img");
    img.src     = item.src;
    img.alt     = item.caption;
    img.loading = "lazy";

    const overlay = document.createElement("div");
    overlay.className = "gallery-overlay";

    const caption = document.createElement("span");
    caption.className = "gallery-caption";
    caption.textContent = item.caption;

    overlay.appendChild(caption);
    wrapper.appendChild(img);
    wrapper.appendChild(overlay);
    gallery.appendChild(wrapper);
  });
}

/**
 * Calculates how many years, months, and days have passed
 * since FRIENDSHIP_START and populates the countdown display.
 */
function computeFriendshipCountdown() {
  const start = new Date(FRIENDSHIP_START);
  const now   = new Date();

  let years  = now.getFullYear() - start.getFullYear();
  let months = now.getMonth()    - start.getMonth();
  let days   = now.getDate()     - start.getDate();

  if (days < 0) {
    months--;
    // Days in previous month
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) { years--; months += 12; }

  // Animate the numbers counting up
  animateCount(cntYears,  years);
  animateCount(cntMonths, months);
  animateCount(cntDays,   days);
}

/**
 * Animates a number counting from 0 to target over ~1s.
 * @param {HTMLElement} el
 * @param {number} target
 */
function animateCount(el, target) {
  let current = 0;
  const step  = Math.max(1, Math.floor(target / 40));
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 30);
}

/* ── 10. TYPEWRITER EFFECT ────────────────────────────────────── */

/**
 * Types text into an element character by character.
 * @param {string} text
 * @param {HTMLElement} el
 * @param {number} speed – ms per character
 */
function startTypewriter(text, el, speed = 38) {
  el.textContent = "";
  let i = 0;
  function type() {
    if (i < text.length) {
      el.textContent += text[i];
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

/* ── 11. CONFETTI ─────────────────────────────────────────────── */

let confettiParticles = [];
let confettiRAF       = null;

const CONFETTI_COLORS = [
  "#c75baa", "#6c63ff", "#ff8a65", "#ffd740",
  "#69f0ae", "#ff6b9d", "#40c4ff", "#b388ff",
];

/** Creates and animates confetti particles on the canvas. */
function launchConfetti() {
  const canvas = confettiCanvas;
  const ctx    = canvas.getContext("2d");

  // Match canvas to window
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  // Spawn 160 particles
  confettiParticles = Array.from({ length: 160 }, () => ({
    x:    Math.random() * canvas.width,
    y:    Math.random() * -canvas.height,
    w:    6 + Math.random() * 9,
    h:    3 + Math.random() * 5,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    speed: 2 + Math.random() * 4,
    spin:  (Math.random() - 0.5) * 0.25,
    angle: Math.random() * Math.PI * 2,
    drift: (Math.random() - 0.5) * 1.5,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confettiParticles.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();

      // Update position
      p.y     += p.speed;
      p.x     += p.drift;
      p.angle += p.spin;

      // Reset when off-screen
      if (p.y > canvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
    });

    confettiRAF = requestAnimationFrame(draw);
  }

  draw();

  // Stop after 7 seconds to save resources
  setTimeout(stopConfetti, 7000);
}

function stopConfetti() {
  if (confettiRAF) {
    cancelAnimationFrame(confettiRAF);
    confettiRAF = null;
  }
  const ctx = confettiCanvas.getContext("2d");
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
}

// Resize canvas on window resize during confetti
window.addEventListener("resize", () => {
  if (confettiRAF) {
    confettiCanvas.width  = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
});

/* ── 12. MUSIC PLAYER ─────────────────────────────────────────── */

bgMusic.volume = parseFloat(volumeSlider.value);

btnPlay.addEventListener("click", () => {
  bgMusic.play().catch(() => {
    // Autoplay policy might block; user gesture required
  });
  btnPlay.hidden  = true;
  btnPause.hidden = false;
});

btnPause.addEventListener("click", () => {
  bgMusic.pause();
  btnPause.hidden = true;
  btnPlay.hidden  = false;
});

volumeSlider.addEventListener("input", () => {
  bgMusic.volume = parseFloat(volumeSlider.value);
});

/* ── 13. VIDEO MODAL ──────────────────────────────────────────── */

btnVideo.addEventListener("click", () => {
  videoModal.classList.remove("hidden");
  birthdayVideo.play().catch(() => {});
  // Trap focus inside modal
  btnCloseVideo.focus();
});

function closeVideoModal() {
  videoModal.classList.add("hidden");
  birthdayVideo.pause();
  birthdayVideo.currentTime = 0;
  btnVideo.focus();
}

btnCloseVideo.addEventListener("click", closeVideoModal);

// Close on backdrop click
videoModal.addEventListener("click", e => {
  if (e.target === videoModal) closeVideoModal();
});

// Close on Escape key
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !videoModal.classList.contains("hidden")) {
    closeVideoModal();
  }
});

/* ── 14. EVENT LISTENERS ──────────────────────────────────────── */

// Start Quest button
btnStart.addEventListener("click", () => {
  currentQuestionIndex = 0;
  questStarted = true;
  showScreen(screenQuestion);
  updateProgress(0, QUESTIONS.length);
  renderQuestion();
});

// Next button (after reward)
btnNext.addEventListener("click", advanceQuest);

// Replay button
btnReplay.addEventListener("click", () => {
  currentQuestionIndex = 0;
  questStarted = false;
  stopConfetti();
  typewriterEl.textContent = "";
  showScreen(screenLanding);
  progressWrap.classList.remove("visible");
});

/* ── 15. KEYBOARD NAVIGATION ──────────────────────────────────── */

// Allow Enter / Space on choice buttons (handled natively for <button>)
// Extra: allow ArrowDown / ArrowUp to move focus between choices
document.addEventListener("keydown", e => {
  if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
  const choices = [...qChoices.querySelectorAll(".choice-btn:not(:disabled)")];
  if (!choices.length) return;
  const focused = choices.indexOf(document.activeElement);
  if (focused === -1) { choices[0].focus(); return; }
  const next = e.key === "ArrowDown"
    ? (focused + 1) % choices.length
    : (focused - 1 + choices.length) % choices.length;
  choices[next].focus();
  e.preventDefault();
});

/* ── 16. INIT ─────────────────────────────────────────────────── */

/** Entry point — called once the DOM is ready. */
function init() {
  startBalloons();
  runLoadingScreen();
  // Landing screen is already ".active" in HTML, so no showScreen() needed.
}

// Wait for DOM to be fully parsed
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
