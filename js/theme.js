// ===== DARK MODE: GESPEICHERTE WAHL LADEN =====
// Läuft sofort (ohne defer), damit die Seite nicht kurz hell aufblitzt
if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.dataset.theme = 'dark';
}

