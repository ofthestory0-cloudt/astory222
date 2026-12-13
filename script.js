// Navigation, small interactions and local-only photo previews.
const pages = [...document.querySelectorAll(".story-page")];
let current = 0;
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const prevBtn = document.getElementById("prevPage");
const nextBtn = document.getElementById("nextPage");
const menu = document.getElementById("pageMenu");
const menuLinks = document.getElementById("menuLinks");

function showPage(index) {
  current = Math.max(0, Math.min(pages.length - 1, index));
  pages.forEach((page, i) => {
    page.classList.toggle("active", i === current);
    page.setAttribute("aria-hidden", i !== current ? "true" : "false");
  });
  const n = String(current + 1).padStart(2, "0");
  progressText.textContent = `${n} / 18`;
  progressBar.style.width = `${((current + 1) / pages.length) * 100}%`;
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === pages.length - 1;
  document.querySelectorAll(".menu-link").forEach((link, i) => link.classList.toggle("current", i === current));
  menu.classList.remove("open");
  window.scrollTo({top: 0, behavior: "smooth"});
}
pages.forEach((page, i) => {
  const link = document.createElement("button");
  link.className = "menu-link";
  link.innerHTML = `<span>${String(i + 1).padStart(2, "0")}</span>${page.dataset.title}`;
  link.addEventListener("click", () => showPage(i));
  menuLinks.appendChild(link);
});
document.querySelectorAll(".next-btn").forEach(btn => btn.addEventListener("click", () => showPage(current + 1)));
prevBtn.addEventListener("click", () => showPage(current - 1));
nextBtn.addEventListener("click", () => showPage(current + 1));
document.getElementById("backToStart").addEventListener("click", () => showPage(0));
document.getElementById("menuToggle").addEventListener("click", () => menu.classList.add("open"));
document.getElementById("menuClose").addEventListener("click", () => menu.classList.remove("open"));
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { menu.classList.remove("open"); closeModal(); closeLightbox(); }
  if (e.key === "ArrowRight" && !document.querySelector(".modal.show,.lightbox.show")) showPage(current + 1);
  if (e.key === "ArrowLeft" && !document.querySelector(".modal.show,.lightbox.show")) showPage(current - 1);
});

// Button ripple feedback.
document.addEventListener("click", e => {
  const btn = e.target.closest("button,.primary-btn,.upload-btn");
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  const size = Math.max(rect.width, rect.height);
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 650);
});

// Message reveal modal.
const messageModal = document.getElementById("messageModal");
const modalText = document.getElementById("modalText");
function closeModal() { messageModal.classList.remove("show"); messageModal.setAttribute("aria-hidden", "true"); }
document.querySelectorAll(".message-card").forEach(card => card.addEventListener("click", () => {
  modalText.textContent = card.dataset.message;
  messageModal.classList.add("show");
  messageModal.setAttribute("aria-hidden", "false");
}));
document.getElementById("modalClose").addEventListener("click", closeModal);
messageModal.addEventListener("click", e => { if (e.target === messageModal) closeModal(); });

// Editable letter reveal with typewriter effect.
const letter = `Dear Anshika,

I don't really know how to put everything into words.

Maybe you never noticed, and maybe you never will. But somewhere between ordinary days and little moments, you became someone special in my thoughts.

I never wanted to make you feel responsible for my feelings. I just wanted to express something that I had kept inside for a long time.

You don't owe me an answer, an explanation or anything in return.

I genuinely hope life gives you happiness, peace and everything you dream of.

Some feelings don't need a perfect ending to be meaningful.

With sincerity,
Ritesh.`;
const envelope = document.getElementById("envelope");
const letterContent = document.getElementById("letterContent");
const typedLetter = document.getElementById("typedLetter");
let typingTimer;
document.getElementById("openLetter").addEventListener("click", () => {
  envelope.classList.add("open");
  letterContent.classList.add("show");
  typedLetter.textContent = "";
  clearInterval(typingTimer);
  let i = 0;
  typingTimer = setInterval(() => {
    typedLetter.textContent += letter[i++] || "";
    if (i >= letter.length) clearInterval(typingTimer);
  }, 18);
});
function closeLetter() {
  clearInterval(typingTimer);
  letterContent.classList.remove("show");
  envelope.classList.remove("open");
}
document.getElementById("closeLetter").addEventListener("click", closeLetter);

// Local photo picker: previews are kept in memory only, never uploaded.
const photoInput = document.getElementById("photoInput");
const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
function closeLightbox() { lightbox.classList.remove("show"); lightbox.setAttribute("aria-hidden", "true"); }
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
photoInput.addEventListener("change", () => {
  const selected = [...photoInput.files].filter(file => file.type.startsWith("image/"));
  if (!selected.length) return;
  const empty = gallery.querySelector(".gallery-empty");
  if (empty) empty.remove();
  selected.forEach(file => {
    const url = URL.createObjectURL(file);
    const tile = document.createElement("div");
    tile.className = "gallery-item";
    const img = document.createElement("img");
    img.src = url; img.alt = "Uploaded personal memory";
    img.addEventListener("click", () => {
      lightboxImage.src = url;
      lightbox.classList.add("show");
      lightbox.setAttribute("aria-hidden", "false");
    });
    const remove = document.createElement("button");
    remove.className = "remove-photo"; remove.textContent = "×"; remove.setAttribute("aria-label", "Remove photo");
    remove.addEventListener("click", () => { URL.revokeObjectURL(url); tile.remove(); if (!gallery.children.length) gallery.innerHTML = '<div class="gallery-empty"><span>✳</span><p>Your memories will appear here.</p></div>'; });
    tile.append(img, remove); gallery.appendChild(tile);
  });
  photoInput.value = "";
});

// Interactive star thoughts.
const starField = document.getElementById("starField");
const starThought = document.getElementById("starThought");
const starLines = [
  "Somewhere, I hope your day is kind to you.",
  "A quiet thought can still mean a lot.",
  "You deserve every good thing coming your way.",
  "Not every feeling needs an answer.",
  "If you ever look up, here's a little hello.",
  "This small universe has a star marked 01."
];
for (let i = 0; i < 26; i++) {
  const star = document.createElement("button");
  star.className = "star";
  star.style.left = `${4 + Math.random() * 91}%`;
  star.style.top = `${7 + Math.random() * 83}%`;
  star.style.animationDelay = `${Math.random() * 2.5}s`;
  star.setAttribute("aria-label", `Reveal star thought ${i + 1}`);
  star.addEventListener("click", () => { starThought.textContent = starLines[i % starLines.length]; });
  starField.appendChild(star);
}

// Optional local music player. Browsers require a user gesture before audio playback.
const audio = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const volumeControl = document.getElementById("volumeControl");
const muteToggle = document.getElementById("muteToggle");
audio.volume = Number(volumeControl.value);
musicToggle.addEventListener("click", async () => {
  if (audio.paused) {
    try { await audio.play(); musicToggle.innerHTML = "♫ <span>Pause music</span>"; }
    catch { musicToggle.innerHTML = "♫ <span>Add music.mp3 first</span>"; }
  } else { audio.pause(); musicToggle.innerHTML = "♫ <span>Play music</span>"; }
});
volumeControl.addEventListener("input", () => { audio.volume = Number(volumeControl.value); audio.muted = false; muteToggle.textContent = "Mute"; });
muteToggle.addEventListener("click", () => { audio.muted = !audio.muted; muteToggle.textContent = audio.muted ? "Unmute" : "Mute"; });

// Loader.
window.addEventListener("load", () => setTimeout(() => document.getElementById("loader").classList.add("done"), 900));
showPage(0);
