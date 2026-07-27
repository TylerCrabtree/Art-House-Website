// Kipling poem
  const kiplingPoem = `<p> They took <span>her</span> from me, while <span>blaming</span> you
</p>`;

  function insertPoemIntoDivs() {
    const textDivs = document.querySelectorAll(".text");
    textDivs.forEach((div) => {
      div.innerHTML = kiplingPoem;
    });
  }

 function flipCard() {
  const flipContainer = document.getElementById('flip-container');
  const resumeImage = document.getElementById('resume-image');

  // If resume is visible, hide it first
  if (resumeImage.style.display === 'block' || resumeImage.style.opacity === '1') {
    if (typeof fadeOutResume === 'function') {
      fadeOutResume(true);
    } else {
      resumeImage.style.display = 'none';
      resumeImage.style.opacity = '0';
    }

    const resumeBtn = document.getElementById('resume-btn');
    if (resumeBtn) {
      resumeBtn.textContent = 'RESUME';
    }

    if (typeof resumeVisible !== 'undefined') {
      resumeVisible = false;
    }
  }

  // Toggle the flip
  flipContainer.classList.toggle('flip');

  // === Disable Microphone when Flipping to Back (Video side) ===
  if (flipContainer.classList.contains('flip')) {
    // Stop the microphone if speech recognition is active
    if (typeof recognition !== 'undefined' && recognition) {
      recognition.stop();
      micDisabled = true;
      console.log("Mic disabled after flipping to video.");
    }
  } else {
    // Optionally, you could re-enable the mic if flipping back to the front
    if (typeof recognition !== 'undefined' && recognition && !micDisabled) {
      recognition.start();
      console.log("Mic re-enabled after flipping back.");
    }
  }
}

  const videos = [

  "https://www.youtube.com/embed/tfmwkyjzPzs?si=5TgtDi0GBWdDYb2x",
  ];

  function getRandomVideo() {
    const randomIndex = Math.floor(Math.random() * videos.length);
    return videos[randomIndex];
  }

  document.addEventListener("DOMContentLoaded", () => {
    insertPoemIntoDivs();
    document.getElementById('random-video').src = getRandomVideo();
  });

  