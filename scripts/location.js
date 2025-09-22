
<script>
let errorButton = null;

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

    button.onclick = () => {
        button.style.opacity = '0';
        setTimeout(() => {
            button.remove();
            errorButton = null;
        }, 500);
    };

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

async function getLocationAndShowCity() {
    if (!navigator.geolocation) {
        showErrorButton("Geolocation not supported.");
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;

        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            const data = await response.json();

            const city = data.address.city || data.address.town || data.address.village || 'your city';
            const message = `FOUND YOU: ${city}`;
            showErrorButton(message);
        } catch (error) {
            console.error("Geolocation lookup failed:", error);
            showErrorButton("FOUND YOU: somewhere 👀");
        }
    }, (err) => {
        console.error("Geolocation error:", err);
        showErrorButton("Location denied or unavailable.");
    });
}

// Delay execution randomly within 2 minutes (0 to 120000 ms)
window.addEventListener('DOMContentLoaded', () => {
    const delay = Math.random() * 120000;
    console.log(`⏳ Showing location message in ${(delay / 1000).toFixed(1)} seconds...`);
    setTimeout(getLocationAndShowCity, delay);
});
</script>
