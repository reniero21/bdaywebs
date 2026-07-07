/* =========================
   ❤️ CONFIG (EDIT THESE)
========================= */

// 👇 Change anniversary date here
const anniversaryDate = new Date("2023-01-09T00:00:00");


/* =========================
   LOVE LETTER ENVELOPE
========================= */

function openLetter(){

    const envelope=document.querySelector(".envelope");

    envelope.classList.toggle("open");

}




/* =========================
   GIFT BOX SURPRISE
========================= */
function openGift() {
  document.getElementById("giftBox").src = "img/bouquet1.png";

  document.getElementById("bouquetTop").classList.remove("hidden");
  document.getElementById("bouquetLeft").classList.remove("hidden");
  document.getElementById("bouquetRight").classList.remove("hidden");
  

  document.getElementById("giftMessage").classList.remove("hidden");
}


/* =========================
   HEARTS ANIMATION
========================= */

function launchHearts() {
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = "20px";
    heart.style.animation = "floatUp 3s linear forwards";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 3000);
  }
}

/* =========================
   SIMPLE CONFETTI
========================= */

function launchConfetti() {
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-10px";
    confetti.style.width = "8px";
    confetti.style.height = "8px";
    confetti.style.background = ["#ff6a88", "#ffcc70", "#c471ed"][Math.floor(Math.random() * 3)];
    confetti.style.animation = "fall 3s linear forwards";
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 3000);
  }
}

/* =========================
   LOVE COUNTER
========================= */

function updateCounter(){
  const now = new Date();
  const diff = now - anniversaryDate;

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000) % 24;
  const minutes = Math.floor(diff / 60000) % 60;
  const seconds = Math.floor(diff / 1000) % 60;

  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
}

setInterval(updateCounter, 1000);
updateCounter();

const songs = [
  {
    title: "🎵 My love",
    src: "img/My love. (3).mp3"
  },
  {
    title: "🎵 Magpakailanman",
    src: "img/Magpakailanman.mp3"
  },
  {
    title: "🎵 lover",
    src: "img/Taylor Swift - Lover.mp3"
  }
];

let currentSong = 0;

const music = document.getElementById("bgMusic");
const title = document.getElementById("musicTitle");

function loadSong(index) {
  music.src = songs[index].src;
  title.textContent = songs[index].title;
}

loadSong(currentSong);

function toggleMusic() {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

function nextSong() {
  currentSong++;

  if (currentSong >= songs.length) {
    currentSong = 0;
  }

  loadSong(currentSong);
  music.play();
}

function setVolume(value) {
  music.volume = value;
}

// Automatically play the next song when one ends
music.addEventListener("ended", nextSong);


/* =========================
   FINAL SURPRISE
========================= */


function finalSurprise() {

  document.getElementById("finalText").innerText =
    "Happy Birthday to the most Amazing/Pretty girl in my life. I hope your loves never fade, I love you forever and ever❤️";

  launchHearts();

  // 🔥 SUPER CONFETTI MODE (UPGRADED)
  launchMegaConfetti();

  bigHeartRain();
}

function launchMegaConfetti(){

  const colors = [
    "#ff4d6d",
    "#ff85a1",
    "#ffd6e0",
    "#ffb3c6",
    "#ffffff",
    "#ff758f"
  ];

  const container = document.body;

  // 💥 MASSIVE AMOUNT (increase this number for chaos 😄)
  for(let i = 0; i < 200; i++){

    const confetti = document.createElement("div");

    confetti.style.position = "fixed";
    confetti.style.width = "8px";
    confetti.style.height = "12px";
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-10px";

    confetti.style.opacity = Math.random();

    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;

    confetti.style.zIndex = "9999";

    confetti.style.borderRadius = "2px";

    // 🎬 animation
    const duration = 2 + Math.random() * 3;

    confetti.style.animation = `fall ${duration}s linear forwards`;

    container.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, duration * 1000);
  }
}
/* =========================
   HEART RAIN EFFECT
========================= */

function bigHeartRain() {
  for (let i = 0; i < 40; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-10px";
    heart.style.fontSize = "25px";
    heart.style.animation = "fall 4s linear forwards";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
  }
}

/* =========================
   ANIMATIONS (DYNAMIC CSS)
========================= */

const style = document.createElement("style");

style.innerHTML = `
@keyframes floatUp {
  0% { transform: translateY(0); opacity: 1; }
  100% { transform: translateY(-100vh); opacity: 0; }
}

@keyframes fall {
  to {
    transform: translateY(110vh) rotate(360deg);
    opacity: 0;
  }
}

@keyframes shake {
  0% { transform: translateX(0); }
  25% { transform: translateX(-10px); }
  50% { transform: translateX(10px); }
  75% { transform: translateX(-10px); }
  100% { transform: translateX(0); }
}
`;

document.head.appendChild(style);