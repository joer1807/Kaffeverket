"use strict";

//menu toggle för hamburgare mobil//

// Hämtar hamburgarknappen och menyn från HTML-koden
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

// Lyssnar efter klick på hamburgarknappen
menuToggle.addEventListener('click', () => {
  // Lägger till eller tar bort klassen "open" på menyn (som vi stajlat i CSS)
  siteNav.classList.toggle('open');
});

