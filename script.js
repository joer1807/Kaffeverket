"use strict";

// HAMBURGERMENY, öppna stänger.  
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
  });
}

// 2. VARUKORGEN
let cart = JSON.parse(localStorage.getItem("kaffeverketCart")) || [];   //hömtar och spara varukorgen i minnet och gör om texten till json//

function saveCart() {  //sparar i webbläsaren om ngt ändras i varukorgen//
  localStorage.setItem("kaffeverketCart", JSON.stringify(cart));
  updateCartUI();   // Uppdaterar varukorgen på skärmen så att siffror och produkter stämmer direkt
}

// Skapar varukorgspanelen och räknaren på ikonen automatiskt på alla sidor
function initCart() {       // Letar upp varukorgsikonen i headern via dess aria-label//
  const cartIconLink = document.querySelector('a[aria-label="Varukorg"]');
  if (cartIconLink) {   // Om ikonen hittas på sidan//
    cartIconLink.style.position = "relative";    // Gör ikonen till referenspunkt så att siffran kan placeras i övre högra hörnet//
    const badge = document.createElement("span");   // Skapar en liten rund bricka (<span>) som visar antal varor i varukorgen//
    badge.id = "cartCount";    // Lägger in räknebrickan inuti varukorgslänken//
    badge.className = "cart-badge";
    badge.textContent = "0";
    cartIconLink.appendChild(badge);
  }

    // Lyssnar efter klick på varukorgsikonen när användaren använder knappen 
    cartIconLink.addEventListener("click", (e) => {
      e.preventDefault();   // Hindrar länken från att hoppa till produkter.html
      openCart();   // Öppnar istället varukorgens sidopanel
    });
  }

  