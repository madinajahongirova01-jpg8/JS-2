const API = "http://localhost:3000";
const KEY = "cart";
let item = null;   
let num = 1;       

//URL
function link() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id") || 1;
}




async function load() {
  const id = link();
  try {
    const res = await axios.get(`${API}/jobs1/${id}`);
    item = res.data;
    show();
    more();
  } catch (err) {
    console.error("Хатоӣ:", err);
  }
}





function show() {
  const p = item;

  document.querySelector(".Info h1").textContent = p.title;
  document.querySelector(".Info .Price").textContent = `$${p.price.toFixed(2)}`;
  document.querySelector(".Rating .gray").textContent = `${p.reviews} Customer Review`;
  document.querySelector(".Info p.desc").textContent = p.description;
  document.querySelector(".MetaInfo p:nth-child(1)").innerHTML = `<b>SKU:</b> ${p.slug}`;
  document.querySelector(".MetaInfo p:nth-child(2)").innerHTML = `<b>Categories:</b> ${p.category}`;

  document.querySelector(".MainImg img").src = p.thumbnail;

  const thumbsBox = document.querySelector(".Thumbs");
  thumbsBox.innerHTML = p.images.map((img, i) =>
    `<img src="${img}" class="${i === 0 ? "active" : ""}">`
  ).join("");

  num = 1;
  document.querySelector(".QtyBox span").textContent = num;
}

// бтн кам ва зиёдкуни
function size() {
  const minusBtn = document.querySelectorAll(".QtyBox button")[0];
  const plusBtn = document.querySelectorAll(".QtyBox button")[1];
  const qtySpan = document.querySelector(".QtyBox span");

  minusBtn.addEventListener("click", () => {
    if (num > 1) num--;
    qtySpan.textContent = num;
  });

  plusBtn.addEventListener("click", () => {
    num++;
    qtySpan.textContent = num;
  });
}

// Гирифтани сабатча
function JSON_get() {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}

// тарафи сабатча
function JSON_save(cart) {
  localStorage.setItem(KEY, JSON.stringify(cart));
}

// доп кадан ба сабатча
function add(product, qty) {
  const cart = JSON_get();
  const existing = cart.find(i => i.id === product.id);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      thumbnail: product.thumbnail,
      price: product.price,
      qty: qty
    });
  }

  JSON_save(cart);
}

// шумора ракам
function count() {
  const cart = JSON_get();
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll(".Badge").forEach(badge => {
    badge.textContent = totalQty;
  });
}

// бтн (Buy Now)
function buy() {
  const buyBtn = document.querySelector(".BtnGreen");
  buyBtn.addEventListener("click", () => {
    add(item, num);
    window.location.href = "cart.html";
  });
}

//  бтн доп  ба сабатча
function cart() {
  const addBtn = document.querySelector(".BtnOutline");
  addBtn.addEventListener("click", () => {
    add(item, num);
    window.location.href = "cart.html";
  });
}





async function more() {
  try {
    const res = await axios.get(`${API}/jobs1`);
    const related = res.data.filter(p => p.id !== item.id).slice(0, 5);

    const grid = document.querySelector(".Related .ProductGrid");
    grid.innerHTML = related.map(p => `
      <div class="Card" data-id="${p.id}">
        <img src="${p.thumbnail}">
        <div class="CardInfo"><h4>${p.title}</h4><span class="CardPrice">$${p.price.toFixed(2)}</span></div>
      </div>
    `).join("");

    grid.querySelectorAll(".Card").forEach(card => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-id");
        window.location.href = `shop.html?id=${id}`;
      });
    });
  } catch (err) {
    console.error("Хатоӣ:", err);
  }
}

// Клик дар икони сабатча
function open() {
  const cartIcon = document.querySelectorAll(".IconBtn")[1];
  if (cartIcon) {
    cartIcon.addEventListener("click", () => {
      window.location.href = "cart.html";
    });
  }
}

let step = 0;

// Функсияи серч
function find() {
  const searchBtn = document.querySelectorAll(".IconBtn")[0];
  if (!searchBtn) return;

  searchBtn.addEventListener("click", () => {
    const cards = document.querySelectorAll(".Card");
    if (cards.length === 0) return;

    cards.forEach(c => c.style.outline = "none");
    step = (step + 1) % cards.length;
    cards[step].style.outline = "2px solid #2e7d32";
    cards[step].scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

load();
size();
buy();
cart();
open();
find();
count();