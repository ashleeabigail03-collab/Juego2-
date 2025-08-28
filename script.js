function toggleMusic() {
  const music = document.getElementById("bg-music");
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

// 🎶 Para que inicie sola al cargar la página
window.onload = () => {
  const music = document.getElementById("bg-music");
  music.play().catch(() => {
    console.log("El navegador bloqueó la reproducción automática. El usuario debe dar click primero.");
  });
};
