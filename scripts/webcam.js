let webcamVideo = null;
let webcamStream = null;
let errorButton = null;
window.savedSnapshot = null;

async function loadModels() {
    await faceapi.nets.tinyFaceDetector.loadFromUri('/models');
    await faceapi.nets.faceExpressionNet.loadFromUri('/models');
    await faceapi.nets.ageGenderNet.loadFromUri('/models');
    console.log("✅ Models loaded");
}

async function startWebcam() {
    await loadModels();

    const video = document.createElement('video');
    video.setAttribute('autoplay', true);
    video.setAttribute('playsinline', true);
    video.style.display = 'none';
    document.body.appendChild(video);
    webcamVideo = video;

    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
        webcamStream = stream;

        video.onloadedmetadata = () => {
            setTimeout(() => {
                captureSnapshot(video);
                setTimeout(analyzeSnapshot, 500); // Analyze after capturing
            }, 800);

            setTimeout(() => {
                stopWebcamAndCleanup();
            }, 5000);
        };
    } catch (err) {
        console.error("Webcam error:", err);
        showErrorButton("ERROR: Could not access camera.", true);
    }
}

function stopWebcamAndCleanup() {
    if (webcamVideo && webcamStream) {
        webcamStream.getTracks().forEach(track => track.stop());
        webcamVideo.remove();
        webcamVideo = null;
        webcamStream = null;
    }

    if (errorButton) {
        errorButton.style.opacity = '0';
        setTimeout(() => {
            if (errorButton) {
                errorButton.remove();
                errorButton = null;
            }
        }, 500);
    }
}

function showErrorButton(text, autoFade = false) {
    const button = document.createElement('button');
    button.className = 'soul-refresh-btn';
    button.innerText = text;

    const top = Math.random() * 80 + 10;
    const left = Math.random() * 80 + 10;
    button.style.position = 'fixed';
    button.style.top = `${top}%`;
    button.style.left = `${left}%`;
    button.style.transform = 'translate(-50%, -50%)';
    button.style.transition = 'opacity 0.5s';
    button.style.opacity = '1';
    button.style.zIndex = '9999';

    button.onclick = () => stopWebcamAndCleanup();
    document.body.appendChild(button);
    errorButton = button;

    if (autoFade) {
        setTimeout(() => {
            if (errorButton) {
                errorButton.style.opacity = '0';
                setTimeout(() => {
                    if (errorButton) {
                        errorButton.remove();
                        errorButton = null;
                    }
                }, 500);
            }
        }, 5000);
    }
}

function captureSnapshot(video) {
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext('2d');
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    window.savedSnapshot = canvas.toDataURL('image/png');
    console.log("📸 Snapshot captured");
}

async function analyzeSnapshot() {
    const img = new Image();
    img.src = window.savedSnapshot;

    img.onload = async () => {
        const detections = await faceapi.detectAllFaces(
            img,
            new faceapi.TinyFaceDetectorOptions()
        ).withFaceExpressions().withAgeAndGender();

        if (detections.length === 0) {
            showErrorButton("Where did you go?");
            return;
        }

        const messages = [];

        if (detections.length === 1) {
            messages.push("You're alone in the frame.");
        } else {
            messages.push(`I see ${detections.length} people.`);
        }

        detections.forEach((d, i) => {
            const gender = d.gender;
            const age = Math.round(d.age);
            const expressions = d.expressions;
            const topExpression = Object.entries(expressions).sort((a, b) => b[1] - a[1])[0][0];
            messages.push(`Person ${i + 1}: ${gender}, ~${age} yrs, looks ${topExpression}`);
        });

        const randomMsg = messages[Math.floor(Math.random() * messages.length)];
        showErrorButton(randomMsg);
    };
}

window.addEventListener('DOMContentLoaded', startWebcam);