let lastShakeTime = 0;

window.addEventListener('devicemotion', (event) => {
  const acceleration = event.accelerationIncludingGravity;

  if (!acceleration) return;

  const { x, y, z } = acceleration;

  // Calculate the total acceleration
  const totalAcceleration = Math.sqrt(x * x + y * y + z * z);

  // Shake threshold (experimentally chosen)
  if (totalAcceleration > 18) {
    const now = Date.now();

    // Prevent repeated shakes within 1 second
    if (now - lastShakeTime > 1000) {
      lastShakeTime = now;

      // Trigger soul overlay on shake
      triggerSoulOverlay();
    }
  }
});

// Ask permission on iOS (required since iOS 13+)
function requestMotionPermission() {
  if (typeof DeviceMotionEvent !== 'undefined' &&
      typeof DeviceMotionEvent.requestPermission === 'function') {
    DeviceMotionEvent.requestPermission()
      .then(permissionState => {
        if (permissionState === 'granted') {
          console.log('Motion permission granted');
        } else {
          alert('Motion permission denied');
        }
      })
      .catch(console.error);
  }
}