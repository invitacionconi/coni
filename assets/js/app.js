const invitationConfig = {
  babyName: "Constanza",
  eventDate: "2026-12-05T16:30:00-03:00",
  timezone: "America/Argentina/Buenos_Aires",
  youtubeId: "tupLwhE49bk",
  whatsappNumber: "5492392633769",
  whatsappMessage: "Hola familia!\nnos vemos el 05/12 🩷",
};

const countdownElements = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};

const timelineList = document.getElementById("timeline-list");
const audioStatus = document.getElementById("audio-status");
const audioToggle = document.getElementById("audio-toggle");
const audioMute = document.getElementById("audio-mute");

const carouselTrack = document.querySelector(".carousel-track");
const carouselItems = carouselTrack ? Array.from(carouselTrack.children) : [];
const carouselDotsContainer = document.getElementById("carousel-dots");
const btnNext = document.querySelector(".carousel-control.next");
const btnPrev = document.querySelector(".carousel-control.prev");
let currentIndex = 0;
const carouselAutoDelay = 3000;
let carouselAutoTimer;

// Audio HTML5 nativo
const audioPlayer = document.getElementById("audio-player");
let soundEnabled = true;

function createWhatsAppLink() {
  const base = `https://wa.me/${invitationConfig.whatsappNumber}`;
  const encoded = encodeURIComponent(invitationConfig.whatsappMessage);
  return `${base}?text=${encoded}`;
}

function initCountdown() {
  const target = new Date(invitationConfig.eventDate);

  function update() {
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) {
      countdownElements.days.textContent = "00";
      countdownElements.hours.textContent = "00";
      countdownElements.minutes.textContent = "00";
      countdownElements.seconds.textContent = "00";
      audioStatus.textContent = `¡Hoy cumple su primer año ${invitationConfig.babyName}!`;
      return;
    }

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    const hrs = hours % 24;
    const mins = minutes % 60;
    const secs = seconds % 60;

    countdownElements.days.textContent = String(days).padStart(2, "0");
    countdownElements.hours.textContent = String(hrs).padStart(2, "0");
    countdownElements.minutes.textContent = String(mins).padStart(2, "0");
    countdownElements.seconds.textContent = String(secs).padStart(2, "0");
  }

  update();
  setInterval(update, 1000);
}

function renderTimeline() {
  if (!timelineList) return;
  invitationConfig.timeline.forEach((entry, index) => {
    const item = document.createElement("div");
    item.className = "timeline-item";
    item.innerHTML = `
      <div class="timeline-item-title">${entry.title}</div>
      <p class="timeline-item-detail">${entry.detail}</p>
    `;
    timelineList.appendChild(item);
  });
}

function initCarousel() {
  if (!carouselTrack || carouselItems.length === 0) return;

  if (carouselDotsContainer) {
    carouselItems.forEach((_, index) => {
      const dot = document.createElement("span");
      dot.dataset.index = String(index);
      dot.addEventListener("click", () => scrollToIndex(index, { userInitiated: true }));
      carouselDotsContainer.appendChild(dot);
    });

    setActiveDot(0);
  }

  btnNext?.addEventListener("click", () => move(1, { userInitiated: true }));
  btnPrev?.addEventListener("click", () => move(-1, { userInitiated: true }));

  carouselTrack.addEventListener("scroll", () => {
    const visibleIndex = Math.round(carouselTrack.scrollLeft / carouselTrack.clientWidth);
    setActiveDot(Math.min(visibleIndex, carouselItems.length - 1));
  });

  startAutoCarousel();
}

function move(direction, { userInitiated = false } = {}) {
  currentIndex = (currentIndex + direction + carouselItems.length) % carouselItems.length;
  scrollToIndex(currentIndex, { userInitiated });
}

function scrollToIndex(index, { userInitiated = false } = {}) {
  currentIndex = index;
  const target = carouselItems[index];
  if (target && carouselTrack) {
    const offset = target.offsetLeft - (carouselTrack.clientWidth - target.clientWidth) / 2;
    carouselTrack.scrollTo({ left: offset, behavior: "smooth" });
  }
  setActiveDot(index);

  if (userInitiated) {
    restartAutoCarousel();
  }
}

function setActiveDot(index) {
  if (!carouselDotsContainer) return;
  const dots = Array.from(carouselDotsContainer.children);
  dots.forEach((dot) => dot.classList.toggle("active", Number(dot.dataset.index) === index));
}

function startAutoCarousel() {
  stopAutoCarousel();
  carouselAutoTimer = setInterval(() => move(1), carouselAutoDelay);
}

function stopAutoCarousel() {
  if (carouselAutoTimer) {
    clearInterval(carouselAutoTimer);
    carouselAutoTimer = undefined;
  }
}

function restartAutoCarousel() {
  startAutoCarousel();
}

function setAudioStatus(message) {
  if (audioStatus) {
    audioStatus.textContent = message;
  }
}

function playAudio() {
  if (!audioPlayer) return;
  audioPlayer.play()
    .then(() => {
      setAudioStatus("Reproduciendo ♪");
    })
    .catch(() => {
      setAudioStatus("Toca para activar");
    });
}

function initializeAudioButtons() {
  audioToggle?.addEventListener("click", () => {
    if (!audioPlayer) return;
    soundEnabled = true;
    audioPlayer.muted = false;
    playAudio();
  });

  audioMute?.addEventListener("click", () => {
    if (!audioPlayer) return;
    soundEnabled = false;
    audioPlayer.muted = true;
    setAudioStatus("Silenciado");
  });
}

function initWelcomeOverlay() {
  const overlay = document.getElementById("welcome-overlay");
  const enterBtn = document.getElementById("enter-btn");

  if (!overlay || !enterBtn) return;

  enterBtn.addEventListener("click", () => {
    // Ocultar overlay
    overlay.classList.add("hidden");

    // Activar audio HTML5 con el toque del usuario
    playAudio();
  });
}

function init() {
  initCountdown();
  renderTimeline();
  initCarousel();
  initializeAudioButtons();
  initWelcomeOverlay();
}

document.addEventListener("DOMContentLoaded", init);
