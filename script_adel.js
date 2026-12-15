const openBtn = document.getElementById("openBtn");
const letter = document.getElementById("letter");
const photoFrame = document.getElementById("photoFrame");
const hint = document.getElementById("hint");

const music = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");
const musicText = document.getElementById("musicText");
const musicIcon = document.getElementById("musicIcon");

if (music) {
  music.volume = 0.55;
  music.loop = true;
}

openBtn?.addEventListener("click", () => {
  const isOpen = letter?.classList.toggle("show") ?? false;

  photoFrame?.classList.toggle("show", isOpen);
  letter?.setAttribute("aria-hidden", String(!isOpen));
  photoFrame?.setAttribute("aria-hidden", String(!isOpen));

  if (isOpen) {
    openBtn.innerHTML = "<span>🌼</span> Surprise unlocked! <span>♡</span>";
    openBtn.classList.add("unlocked");
    if (hint) hint.textContent = "Yay! Semoga pesan kecil ini bikin harimu lebih cerah. 🌻";
    setTimeout(() => letter?.scrollIntoView({ behavior: "smooth", block: "start" }), 180);
  } else {
    openBtn.innerHTML = "<span>🌻</span> Buka surat kecilmu <span>✉</span>";
    openBtn.classList.remove("unlocked");
    if (hint) hint.textContent = "Suratnya tetap di sini. Boleh dibaca lagi kapan saja.";
  }
});

musicBtn?.addEventListener("click", async () => {
  if (!music) return;

  if (music.paused) {
    try {
      await music.play();
    } catch (error) {
      console.error("Audio gagal diputar:", error);
      if (musicText) musicText.textContent = "Audio belum bisa diputar";
      if (hint) hint.textContent = "Pastikan file MP3 ada satu folder dengan index.html dan nama filenya sama persis.";
    }
  } else {
    music.pause();
  }
});

music?.addEventListener("play", () => {
  if (musicText) musicText.textContent = "Pause the sunshine";
  if (musicIcon) musicIcon.textContent = "Ⅱ";
  musicBtn?.setAttribute("aria-pressed", "true");
});

music?.addEventListener("pause", () => {
  if (musicText) musicText.textContent = "Play the sunshine";
  if (musicIcon) musicIcon.textContent = "♫";
  musicBtn?.setAttribute("aria-pressed", "false");
});

music?.addEventListener("error", () => {
  if (musicText) musicText.textContent = "Music file not found";
  if (hint) hint.textContent = "Cek nama dan lokasi file MP3. Browser tidak mengizinkan musik otomatis tanpa klik.";
});

// Kelopak kecil bernuansa sakura dan bunga matahari.
const petals = ["🌼", "🌻", "🌸", "✿", "🍃", "✧"];
for (let i = 0; i < 18; i++) {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = petals[Math.floor(Math.random() * petals.length)];
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.fontSize = `${12 + Math.random() * 12}px`;
  petal.style.animationDuration = `${14 + Math.random() * 15}s`;
  petal.style.animationDelay = `${-Math.random() * 25}s`;
  petal.style.setProperty("--drift", `${Math.random() * 130 - 65}px`);
  document.body.appendChild(petal);
}
