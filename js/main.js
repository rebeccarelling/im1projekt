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

// ===== BURGER-MENÜ (HANDY) =====
const menuToggle = document.querySelector('.menu-toggle');
const menuClose = document.querySelector('.menu-close');
const mainNav = document.getElementById('main-nav');

if (menuToggle && menuClose && mainNav) {
    // Menü öffnen (true) oder schliessen (false)
    function setMenu(open) {
        mainNav.classList.toggle('is-open', open);
        menuToggle.setAttribute('aria-expanded', String(open));

        if (open) {
            menuClose.focus();
        } else {
            menuToggle.focus();
        }
    }

    // Klick auf ☰
    menuToggle.addEventListener('click', function () {
        setMenu(true);
    });

    // Klick auf ✕
    menuClose.addEventListener('click', function () {
        setMenu(false);
    });

    // Klick auf einen Link im Menü schliesst es
    // (wichtig für «Impressum» auf der Über-mich-Seite: dort bleibt man auf derselben Seite)
    mainNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            mainNav.classList.remove('is-open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Esc-Taste schliesst das Menü
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
            setMenu(false);
        }
    });
}


// ===== DARK MODE: SCHALTER =====
const themeToggle = document.querySelector('.theme-toggle');
const root = document.documentElement;

if (themeToggle) {
    // Schalter an die gespeicherte Wahl anpassen (siehe theme.js)
    themeToggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));

    themeToggle.addEventListener('click', function () {
        if (root.dataset.theme === 'dark') {
            root.dataset.theme = 'light';
            themeToggle.setAttribute('aria-pressed', 'false');
        } else {
            root.dataset.theme = 'dark';
            themeToggle.setAttribute('aria-pressed', 'true');
        }

        localStorage.setItem('theme', root.dataset.theme);
    });
}



