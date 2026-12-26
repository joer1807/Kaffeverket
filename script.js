"use strict";

// 1. HAMBURGERMENY (Din befintliga kod)
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
  });
}

// 2. VARUKORG
let cart = JSON.parse(localStorage.getItem("kaffeverketCart")) || [];   //hömtar och spara varukorgen i minnet och gör om texten till json//

function saveCart() {  //sparar i webbläsaren om ngt ändras i varukorgen//
  localStorage.setItem("kaffeverketCart", JSON.stringify(cart));
  updateCartUI();   // Uppdaterar varukorgen på skärmen så att siffror och produkter stämmer direkt
}

// Skapar varukorgspanelen och räknaren på ikonen automatiskt på alla sidor
function initCart() {
  const cartIconLink = document.querySelector('a[aria-label="Varukorg"]');
  if (cartIconLink) {
    cartIconLink.style.position = "relative";
    const badge = document.createElement("span");
    badge.id = "cartCount";
    badge.className = "cart-badge";
    badge.textContent = "0";
    cartIconLink.appendChild(badge);

    cartIconLink.addEventListener("click", (e) => {
      e.preventDefault();
      openCart();
    });
  }

  