
const CART_KEY = "comfy_cart";

function getCart() {
  const raw = localStorage.getItem(CART_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function addToCart(product) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart(cart);
  renderCart();
}

function changeQty(id, delta) {
  let cart = getCart();
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== id);
  }

  saveCart(cart);
  renderCart();
}

function removeFromCart(id) {
  const cart = getCart().filter((i) => i.id !== id);
  saveCart(cart);
  renderCart();
}

export function renderCart() {
  const cart = getCart();

  const badge = document.getElementById("cartCount");
  const itemsBox = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");

  if (!badge || !itemsBox || !totalEl) return;

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalQty;
  badge.style.display = totalQty > 0 ? "flex" : "none";

  itemsBox.innerHTML = "";

  if (cart.length === 0) {
    itemsBox.innerHTML = `<p class="cart-empty">Your bag is empty.</p>`;
  }

  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">$${item.price.toFixed(2)}</p>
        <div class="cart-item-qty">
          <button class="qty-btn plus" data-act="plus" data-id="${item.id}">+</button>
          <span>${item.qty}</span>
          <button class="qty-btn minus" data-act="minus" data-id="${item.id}">−</button>
        </div>
      </div>
      <button class="cart-item-remove" data-act="remove" data-id="${item.id}">✕</button>
    `;
    itemsBox.appendChild(row);
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  totalEl.textContent = `$${total.toFixed(2)}`;
}

export function initCartUI() {
  const cartBtn = document.getElementById("cartBtn");
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  const closeBtn = document.getElementById("cartCloseBtn");
  const itemsBox = document.getElementById("cartItems");

  cartBtn.addEventListener("click", () => {
    drawer.classList.add("open");
    overlay.classList.add("open");
  });

  function close() {
    drawer.classList.remove("open");
    overlay.classList.remove("open");
  }

  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", close);

  itemsBox.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;

    const id = Number(btn.dataset.id);
    const act = btn.dataset.act;

    if (act === "plus") changeQty(id, 1);
    if (act === "minus") changeQty(id, -1);
    if (act === "remove") removeFromCart(id);
  });

  renderCart();
}
