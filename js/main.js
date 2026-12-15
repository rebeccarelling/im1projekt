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

// ===== KONTAKT: POP-UP NACH DEM SENDEN =====
const contactForm = document.querySelector('.contact-form');
const dialog = document.getElementById('confirm-dialog');

// Nur ausführen, wenn es Formular und Pop-up auf dieser Seite gibt
if (contactForm && dialog) {
    const steps = dialog.querySelectorAll('.dialog-step');
    const closeButton = dialog.querySelector('.dialog-close');

    // Zeigt nur den gewünschten Schritt, versteckt die anderen
    function showStep(number) {
        steps.forEach(function (step) {
            step.hidden = step.dataset.step !== String(number);
        });
    }

    // Formular wird abgeschickt
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();
        showStep(1);
        dialog.showModal();

        setTimeout(function () {
            showStep(2);
        }, 600);

        setTimeout(function () {
            showStep(3);
            closeButton.focus();
        }, 1400);
    });

    // Klick auf «Schliessen»
    closeButton.addEventListener('click', function () {
        dialog.close();
    });

    // Wenn das Pop-up schliesst (Button oder Esc): Formular leeren
    dialog.addEventListener('close', function () {
        contactForm.reset();
    });
}

