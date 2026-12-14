function openLetter() {
  document.getElementById("welcome").style.display = "none";

  document.getElementById("main-content").classList.remove("hidden");

  window.scrollTo(0, 0);
}

function showSurprise() {
  document.getElementById("surprise").innerHTML =
    "I LOVE YOU SOOO MUCH, THANGOOO! 🥹❤️💋";
}

function createHeart() {
  const heart = document.createElement("div");

  heart.className = "heart";

  const emojis = ["💗", "💕", "❤️", "💖", "🌸", "🦋"];

  heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

  heart.style.left = Math.random() * 100 + "vw";

  heart.style.fontSize = 15 + Math.random() * 20 + "px";

  heart.style.animationDuration = 5 + Math.random() * 5 + "s";

  document.getElementById("hearts").appendChild(heart);

  setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 700);
