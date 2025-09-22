let resumeVisible = false;
let fadeOutTimeout, hideTimeout;

function toggleResume() {
  const resumeImage = document.getElementById('resume-image');
  const resumeImg = document.getElementById('resume-img');
  const resumeBtn = document.getElementById('resume-btn');
  const flipContainer = document.getElementById('flip-container');
  const resolverText = document.getElementById('resolver-text');

  // If video is flipped, flip it back before showing resume
  if (flipContainer && flipContainer.classList.contains('flip')) {
    flipContainer.classList.remove('flip');
  }

  if (!resumeVisible) {
    resumeVisible = true;
    resumeBtn.textContent = 'HIDE';

    // Hide resolver text
    if (resolverText) {
      resolverText.style.transition = 'opacity 0.5s ease-out';
      resolverText.style.opacity = '0';
    }

    // Show and animate resume
    resumeImage.style.display = 'block';
    resumeImage.style.opacity = '0';
    resumeImage.style.transform = 'translate(-50%, -50%) scale(0.95)';
    resumeImage.style.filter = 'blur(4px) brightness(0.7)';
    resumeImage.style.transition = 'opacity 1.5s ease-out, transform 1.5s ease-out, filter 1.5s ease-out';
    void resumeImage.offsetWidth;

    resumeImage.style.opacity = '1';
    resumeImage.style.transform = 'translate(-50%, -50%) scale(1)';
    resumeImage.style.filter = 'blur(0px) brightness(1)';
    resumeImg.style.opacity = '0.9';

    fadeOutTimeout = setTimeout(() => {
      fadeOutResume();
    }, 10000);

  } else {
    fadeOutResume(true);
  }
}

function fadeOutResume(immediate = false) {
  const resumeImage = document.getElementById('resume-image');
  const resumeBtn = document.getElementById('resume-btn');
  const resolverText = document.getElementById('resolver-text');

  if (immediate) {
    // Instantly hide resume
    resumeImage.style.transition = 'none';
    resumeImage.style.opacity = '0';
    resumeImage.style.display = 'none';

    // Instantly fade in resolver text
    if (resolverText) {
      resolverText.style.transition = 'opacity 0.5s ease-in';
      resolverText.style.opacity = '1';
    }

    resumeBtn.textContent = 'RESUME';
    resumeVisible = false;

    clearTimeout(fadeOutTimeout);
    clearTimeout(hideTimeout);

  } else {
    // Animate fade out
    resumeImage.style.transition = 'opacity 1.2s ease-in, transform 1.2s ease-in, filter 1.2s ease-in';
    resumeImage.style.opacity = '0';
    resumeImage.style.transform = 'translate(-50%, -50%) scale(0.98)';
    resumeImage.style.filter = 'blur(3px) brightness(0.6)';

    // Animate fade in of resolver text
    if (resolverText) {
      resolverText.style.transition = 'opacity 1.2s ease-in';
      resolverText.style.opacity = '1';
    }

    hideTimeout = setTimeout(() => {
      resumeImage.style.display = 'none';
      resumeImage.style.transition = 'none';

      resumeBtn.textContent = 'RESUME';
      resumeVisible = false;
    }, 1200);
  }
}
