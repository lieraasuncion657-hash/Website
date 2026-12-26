const slider = document.getElementById("slider");
const pages = document.querySelectorAll(".page");
const dots = document.querySelectorAll(".dot");
const pageCount = document.getElementById("pageCount");

let currentPage = 0;

function goToPage(index) {
  currentPage = Math.max(0, Math.min(index, pages.length - 1));

  slider.style.transform =
    `translate3d(-${currentPage * 100}%, 0, 0)`;

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentPage);
  });

  pageCount.textContent =
    `${String(currentPage + 1).padStart(2, "0")} / 05`;
}

// =================================
// SWIPE NAVIGATION
// =================================

let startX = 0;
let startY = 0;
let startTime = 0;
let startTarget = null;

slider.addEventListener("touchstart", (e) => {
  const touch = e.changedTouches[0];

  startX = touch.clientX;
  startY = touch.clientY;
  startTime = Date.now();
  startTarget = e.target;
}, { passive: true });

slider.addEventListener("touchend", (e) => {
  if (!startTarget) return;

  if (startTarget.closest("button, .letter")) {
    startTarget = null;
    return;
  }

  const touch = e.changedTouches[0];

  const dx = touch.clientX - startX;
  const dy = touch.clientY - startY;
  const duration = Date.now() - startTime;

  if (
    Math.abs(dx) > 60 &&
    Math.abs(dx) > Math.abs(dy) * 1.3 &&
    duration < 1000
  ) {
    if (dx < 0) {
      goToPage(currentPage + 1);
    } else {
      goToPage(currentPage - 1);
    }
  }

  startTarget = null;
}, { passive: true });

slider.addEventListener("touchcancel", () => {
  startTarget = null;
}, { passive: true });

// =================================
// ENVELOPE
// =================================

const envelope = document.getElementById("envelope");
const envelopeHint = document.getElementById("envelopeHint");

envelope.addEventListener("click", () => {
  envelope.classList.toggle("open");

  envelopeHint.textContent =
    envelope.classList.contains("open")
      ? "Tap again to close the letter"
      : "Tap the envelope to open it";
});


// NO BUTTON - TELEPORT EVERY TIME IT IS TAPPED

const noArena = document.getElementById("noArena");
const noButton = document.getElementById("noButton");
const noMessage = document.getElementById("noMessage");

let noTapCount = 0;

function moveNoButton() {
  const arenaWidth = noArena.clientWidth;
  const arenaHeight = noArena.clientHeight;

  const buttonWidth = noButton.offsetWidth;
  const buttonHeight = noButton.offsetHeight;

  const maxX = Math.max(0, arenaWidth - buttonWidth);
  const maxY = Math.max(0, arenaHeight - buttonHeight);

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noButton.style.transform = "none";
  noButton.style.left = randomX + "px";
  noButton.style.top = randomY + "px";
}

// Every tap makes NO teleport.
noButton.addEventListener("click", function(event) {
  event.preventDefault();
  event.stopPropagation();

  noTapCount++;

  moveNoButton();

  noMessage.textContent =
    "You really tried! 😂 Try again! ♡";
});

// Support mobile taps without double-triggering.
noButton.addEventListener("touchend", function(event) {
  event.preventDefault();
  event.stopPropagation();

  noTapCount++;
  moveNoButton();

  noMessage.textContent =
    "Not so fast! 😂 Try again! ♡";
}, { passive: false });
// =================================
// YES BUTTON
// =================================

const yesButton = document.getElementById("yesButton");
const finalTitle = document.getElementById("finalTitle");
const finalMessage = document.getElementById("finalMessage");

yesButton.addEventListener("click", () => {
  finalTitle.textContent = "You said YES! 💍";

  finalMessage.textContent =
    "Here's to a beautiful new chapter, more laughter, " +
    "more memories, and countless moments together. ♡";

  goToPage(4);
  createHearts();
});

// =================================
// RESTART
// =================================

const restartButton =
  document.getElementById("restartButton");

restartButton.addEventListener("click", () => {
  goToPage(0);

  noClicked = false;
  noMessage.textContent = "";

  noButton.style.left = "50%";
  noButton.style.top = "50%";
  noButton.style.transform = "translate(-50%, -50%)";

  finalTitle.textContent =
    "You made my universe brighter!";

  finalMessage.textContent =
    "Here's to more memories, laughter, adventures, " +
    "and beautiful moments. Thank you for being part of my story. ♡";
});

// =================================
// BACKGROUND STARS
// =================================

const stars = document.getElementById("stars");

for (let i = 0; i < 95; i++) {
  const star = document.createElement("span");

  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 4 + "s";
  star.style.animationDuration =
    (2 + Math.random() * 4) + "s";

  stars.appendChild(star);
}

// =================================
// CELEBRATION HEARTS
// =================================

function createHearts() {
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement("span");

    heart.textContent =
      Math.random() > 0.5 ? "♡" : "♥";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.color = "#ff9bcf";
    heart.style.fontSize =
      (15 + Math.random() * 22) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "20";
    heart.style.transition =
      "transform 3s ease, opacity 3s ease";

    document.body.appendChild(heart);

    requestAnimationFrame(() => {
      heart.style.transform =
        `translateY(-${window.innerHeight + 80}px) rotate(${Math.random() * 180}deg)`;

      heart.style.opacity = "0";
    });

    setTimeout(() => heart.remove(), 3200);
  }
}
