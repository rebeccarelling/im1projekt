// ===== HOTSPOTS: Klick öffnet die Info-Karte =====
const hotspots = document.querySelectorAll('.hotspot');

// Alle Karten schliessen
function closeAllCards() {
    hotspots.forEach(function (hotspot) {
        const card = document.getElementById(hotspot.getAttribute('aria-controls'));
        card.hidden = true;
        hotspot.setAttribute('aria-expanded', 'false');
    });
}

// Klick auf einen Hotspot
hotspots.forEach(function (hotspot) {
    hotspot.addEventListener('click', function () {
        const card = document.getElementById(hotspot.getAttribute('aria-controls'));
        const isOpen = hotspot.getAttribute('aria-expanded') === 'true';

        closeAllCards();

        if (!isOpen) {
            card.hidden = false;
            hotspot.setAttribute('aria-expanded', 'true');
        }
    });
});

// Klick auf «×» in einer Karte
document.querySelectorAll('.info-card-close').forEach(function (button) {
    button.addEventListener('click', closeAllCards);
});

// Escape-Taste schliesst die Karte
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closeAllCards();
    }
});

