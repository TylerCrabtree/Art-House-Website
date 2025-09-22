function triggerSoulOverlay() {
  const overlay = document.createElement("div");
  overlay.className = "soul-overlay";
  document.body.appendChild(overlay);

  // fade in quickly
  setTimeout(() => {
    overlay.style.opacity = "0.5";
  }, 30); // slight delay to trigger CSS transition

  // fade out after 3s
  setTimeout(() => {
    overlay.style.opacity = "0";
    setTimeout(() => overlay.remove(), 500); // remove after fade-out
  }, 2000);
}

// Randomly spawn the SOUL REFRESH button
function showSoulRefreshButton() {
  const btn = document.createElement('button');
  btn.className = 'soul-refresh-btn';
  btn.textContent = 'SOUL REFRESH';

  const top = Math.random() * 80 + 10; // 10% to 90%
  const left = Math.random() * 80 + 10;
  btn.style.top = `${top}%`;
  btn.style.left = `${left}%`;
  btn.style.transform = 'translate(-50%, -50%)';

  btn.addEventListener('click', () => {
    btn.remove();
    triggerSoulOverlay();
    navigator.vibrate(200);  // Vibrates for 200 milliseconds

  });

  document.body.appendChild(btn);

  // auto-remove button after 5 seconds if not clicked
  setTimeout(() => {
    btn.style.opacity = '0';
    setTimeout(() => btn.remove(), 300);
  }, 5000);
}

// spawn button every ~15 seconds
setInterval(showSoulRefreshButton, 15000);