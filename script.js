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

// Skapar räknaren på varukorgsikonen och aktiverar klick-funktionen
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
  } // Avslutar if-satsen 
} // Avslutar hela initCart-funktionen

//öppnar och stänger varukorgen. HTML-sidopanel- lägger en gång här och
//inte i alla HTML filer.När init CART körs så slås HTML child på automatiskt. 

// Skapar HTML för sidopanelen och den mörka bakgrunden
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


// stänger varukorgen vid klick på krysset 
document.getElementById("closeCartBTN").addEventListener("click", closeCart);
document.getElementById("cartOverlay").addEventListener("click", closeCart);

//plus och minusknapparna innuti varukorgen 
document.getElementById("cartItems").addEventlisterner("click", (e)=> {
const btn = e.target.closest("button[data-action]"); //kollar vad anv tryckte på
if (!btn) return;  //om anv trycker annanstans, avbryts functionen. 
const index = Number(btn.dataset.index); //läser av index varan, vilken vara 
    const delta = btn.dataset.action === "increase" ? 1 : -1;  //svår!!! öka eller minska, förändring + 1 eller -1. 
    changeQty(index, delta); //den här skickar med vilken vara + 1 eller-1 till varukorgen. 
  });

  //slutför köp- knappen kommer här 

  document.getElementById("checkoutBtn").addEventListener("click" , () => {
if (cart.length === 0) return; //om korgen är noll. 
alert("Tck för din beställning hos Kaffeverket! (demoköp i skoluppgift!)");
// popup vid köp
cart = []; // en array för att samla anv inkorg
saveCart(); //sparar en plats där allt landar
closeCart(); //stänger
});
  



