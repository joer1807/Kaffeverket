"use strict";

// 1. HAMBURGERMENY - Öppnar och stänger menyn
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
  });
}

// 2. VARUKORGEN
// Hämtar sparad varukorg från webbläsarens minne (localStorage) och gör om textsträngen till en JavaScript-array (eller skapar en tom array om inget finns sparat)
let cart = JSON.parse(localStorage.getItem("kaffeverketCart")) || [];

// Sparar varukorgen i webbläsaren när något ändras
function saveCart() {
  localStorage.setItem("kaffeverketCart", JSON.stringify(cart)); // Gör om arrayen till en JSON-textsträng och sparar den
  updateCartUI(); // Uppdaterar varukorgen på skärmen så att siffror och produkter stämmer direkt
}

// Skapar räknaren på varukorgsikonen, sidopanelen och aktiverar alla klick-funktioner
function initCart() {
  // Letar upp varukorgsikonen i headern via dess aria-label
  const cartIconLink = document.querySelector('a[aria-label="Varukorg"]');

  // Om ikonen hittas på sidan körs koden nedan (annars hoppas den över)
  if (cartIconLink) {
    cartIconLink.style.position = "relative"; // Ändrar CSS till relative så att siffran kan placeras i förhållande till ikonen (t.ex. övre högra hörnet)
    
    const badge = document.createElement("span"); // Skapar ett nytt HTML-element (<span>) i minnet som ska visa antalet varor
    badge.id = "cartCount"; // Ger <span>-elementet ett ID så att annan kod enkelt kan hitta och uppdatera siffran
    badge.className = "cart-badge"; // Ger elementet en CSS-klass för styling
    badge.textContent = "0"; // Sätter startvärdet inuti brickan till 0
    cartIconLink.appendChild(badge); // Lägger in räknebrickan inuti varukorgslänken så att den syns på webbsidan

    // Lyssnar efter klick på varukorgsikonen
    cartIconLink.addEventListener("click", (e) => {
      e.preventDefault(); // Hindrar länkens standardbeteende (t.ex. omladdning eller att hoppa till en annan sida)
      openCart(); // Anropar funktionen openCart() som öppnar varukorgens sidopanel
    }); // Avslutar klick-lyssnaren
  } // Avslutar if-satsen (OBS: initCart fortsätter nedan!)

  // Skapar HTML för sidopanelen en gång här i JS i stället för i alla HTML-filer.
  // När initCart körs läggs panelen till automatiskt på sidan.
  const drawerHTML = `
    <div id="cartOverlay" class="cart-overlay"></div>
    <aside id="cartDrawer" class="cart-drawer" aria-label="Din varukorg">
      <div class="cart-drawer-header">
        <h2>Din varukorg</h2>
        <button type="button" id="closeCartBtn" class="close-cart-btn" aria-label="Stäng varukorg">&times;</button>
      </div>
      <div id="cartItems" class="cart-items"></div>
      <div class="cart-drawer-footer">
        <p class="cart-total">Totalt: <strong id="cartTotal">0 kr</strong></p>
        <p id="freeShippingMsg" class="free-shipping-msg"></p>
        <button type="button" id="checkoutBtn" class="btn-hero checkout-btn">Slutför köp</button>
      </div>
    </aside>
  `;
  document.body.insertAdjacentHTML("beforeend", drawerHTML);

  // Stänger varukorgen vid klick på krysset eller den mörka bakgrunden 
  document.getElementById("closeCartBtn").addEventListener("click", closeCart);
  document.getElementById("cartOverlay").addEventListener("click", closeCart);

  // Plus- och minusknapparna inuti varukorgen 
  document.getElementById("cartItems").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]"); // Kollar om användaren tryckte på en plus- eller minusknapp
    if (!btn) return; // Om användaren tryckte någon annanstans avbryts funktionen
    const index = Number(btn.dataset.index); // Läser av indexet för att veta vilken vara i listan som ska ändras
    const delta = btn.dataset.action === "increase" ? 1 : -1; // Om knappen är "increase" blir förändringen +1, annars -1
    changeQty(index, delta); // Skickar med vilken vara och förändringen (+1 eller -1) till changeQty
  });

  // Slutför köp-knappen
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) return; // Avbryter om varukorgen är tom
    alert("Tack för din beställning hos Kaffeverket! (demoköp i skoluppgift!)"); // Popup vid köp
    cart = []; // Tömmer varukorgslistan (arrayen)
    saveCart(); // Sparar den tomma varukorgen i localStorage och uppdaterar skärmen
    closeCart(); // Stänger sidopanelen
  });

  // Kopplar alla "Lägg i varukorg"-knappar på sidan
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price);

      // Säkerhetskoll utifall en knapp saknar namn eller giltigt pris
      if (!name || isNaN(price)) return;

      addToCart(name, price);
      openCart();
    });
  });

  // Ritar ut varukorgen direkt när sidan laddas
  updateCartUI();
} // Här avslutas hela initCart-funktionen!!!!!!!!!!!!!
//:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::://

//lägger till en vara i varukorgen eller ökar på om redan finns
 
function addToCart(name, price) {
  const existing = cart.find((item) => item.name === name); // Letar om varan redan finns i varukorgen
  if (existing) {
    existing.qty += 1; // Om den finns, öka antalet (qty) med 1
  } else {
    cart.push({ name, price, qty: 1 }); // Om det är en ny vara, lägg till den som ett objekt i listan
  }
  saveCart(); // Sparar varukorgen i webbläsaren
}

// Ändrar antalet av en vara eller tar bort den helt om antalet blir 0
function changeQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1); // Tar bort produkten ur listan om antalet är 0 eller mindre
  }
  saveCart(); // Sparar och uppdaterar varukorgen
}

//fri frakt över 400kr//
// Öppnar sidopanelen för varukorgen
function openCart() {
  document.getElementById("cartDrawer").classList.add("open"); // Lägger till klassen "open" så panelen visas
  document.getElementById("cartOverlay").classList.add("open"); // Visar den mörka bakgrunden
}

// Stänger sidopanelen för varukorgen
function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open"); // Tar bort klassen "open" så panelen döljs
  document.getElementById("cartOverlay").classList.remove("open"); // Döljer den mörka bakgrunden
}

// Uppdaterar siffror, produktlista, totalsumma och fri frakt-meddelande
function updateCartUI() { 
  const badge = document.getElementById("cartCount");
  const itemsContainer = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  const shippingEl = document.getElementById("freeShippingMsg");

// Räknar ihop totalt antal varor och totalpris i hela varukorgen
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Uppdaterar siffran på varukorgsikonen (göms om varukorgen är tom)
  if (badge) {
    badge.textContent = totalQty;
    badge.style.display = totalQty > 0 ? "flex" : "none";
  }

  if (!itemsContainer) return; // Avbryter om varukorgspanelen inte finns på sidan

  //om finns varor i korgen, ritar ut via HTML; 

  // Ritar ut innehållet i varukorgen (antingen "tom" eller en lista med varor)
  if (cart.length === 0) {
    itemsContainer.innerHTML = `<p class="empty-cart">Din varukorg är tom just nu.</p>`;
  } else {
    itemsContainer.innerHTML = cart
      .map(
        (item, index) => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <p>${item.price} kr / st</p>
          </div>
          <div class="cart-qty-controls">
            <button type="button" data-action="decrease" data-index="${index}" aria-label="Minska antal">&minus;</button>
            <span>${item.qty}</span>
            <button type="button" data-action="increase" data-index="${index}" aria-label="Öka antal">+</button>
          </div>
        </div>
      `
      )
      .join("");
  }

//totalsumman längst ner i korgen ritas ut. 

// Skriver ut totalsumman längst ner i varukorgen
  totalEl.textContent = `${totalPrice} kr`;

  // Visar meddelande om hur mycket som är kvar till fri frakt (499 kr)
  if (totalPrice >= 499) {
    shippingEl.textContent = "Grattis! Du har uppnått fri frakt (över 499 kr).";
  } else if (totalPrice > 0) {
    shippingEl.textContent = `Handla för ${499 - totalPrice} kr till för fri frakt.`;
  } else {
    shippingEl.textContent = "";
  }
}

// Startar hela varukorgen när sidan laddas
initCart();