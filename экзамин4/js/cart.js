const CART_KEY = "greenshop_cart";
const SHIPPING_COST = 16;

const getCart = () => JSON.parse(localStorage.getItem(CART_KEY)) || [];

const saveCart = (cart) => localStorage.setItem(CART_KEY, JSON.stringify(cart));

const updateCart = (newCart) => {
    saveCart(newCart);
    renderCart();
    updateCartBadge();
};

const renderCart = () => {
    const cart = getCart();
    const tbody = document.querySelector("#CartTable tbody");

    if (!cart.length) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;padding:30px;color:#999;">
                    Сабатчаи шумо холӣ аст
                </td>
            </tr>`;
        renderTotals(cart);
        return;
    }

    tbody.innerHTML = cart.map(item => `
        <tr data-id="${item.id}">
            <td>
                <div class="ProductCell">
                    <img src="${item.thumbnail}" alt="${item.title}">
                    <div>
                        <div>${item.title}</div>
                        <div class="Sku">SKU: ${item.id}</div>
                    </div>
                </div>
            </td>
            <td class="PriceCell">$${item.price.toFixed(2)}</td>
            <td>
                <div class="QtyBox">
                    <button class="MinusBtn">−</button>
                    <span>${item.qty}</span>
                    <button class="PlusBtn">+</button>
                </div>
            </td>
            <td class="TotalCell">$${(item.price * item.qty).toFixed(2)}</td>
            <td><button class="DeleteBtn">🗑</button></td>
        </tr>
    `).join("");

    attachRowEvents();
    renderTotals(cart);
};

// Ислоҳ шуд: акнун ин як функсияи томаст, дуруст пӯшида шудааст
const attachRowEvents = () => {
    document.querySelectorAll(".PlusBtn").forEach(btn => {
        btn.onclick = e => changeQty(e.target.closest("tr").dataset.id, 1);
    });

    document.querySelectorAll(".MinusBtn").forEach(btn => {
        btn.onclick = e => changeQty(e.target.closest("tr").dataset.id, -1);
    });

    document.querySelectorAll(".DeleteBtn").forEach(btn => {
        btn.onclick = e => deleteItem(e.target.closest("tr").dataset.id);
    });
};

const changeQty = (id, value) => {
    const cart = getCart().map(item => {
        if (String(item.id) === String(id)) {
            item.qty = Math.max(0, item.qty + value);
        }
        return item;
    });
    updateCart(cart);
};

const deleteItem = (id) => {
    const newCart = getCart().filter(item => String(item.id) !== String(id));
    updateCart(newCart);
};

const renderTotals = (cart) => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = cart.length ? SHIPPING_COST : 0;
    const total = subtotal + shipping;

    const rows = document.querySelectorAll(".TotalsRow");
    rows[0].querySelector("span:last-child").textContent = `$${subtotal.toFixed(2)}`;
    rows[2].querySelector("span:last-child").textContent = `$${shipping.toFixed(2)}`;
    document.querySelector(".TotalsRow.final span:last-child").textContent = `$${total.toFixed(2)}`;
};

const updateCartBadge = () => {
    const total = getCart().reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll(".Badge").forEach(badge => {
        badge.textContent = total;
    });
};

let searchDemoIndex = 0;

const setupSearchIcon = () => {
    const searchBtn = document.querySelector(".IconBtn");
    if (!searchBtn) return;

    searchBtn.onclick = () => {
        const cards = document.querySelectorAll(".Card");
        if (!cards.length) return;

        cards.forEach(card => card.style.outline = "none");
        searchDemoIndex = (searchDemoIndex + 1) % cards.length;

        cards[searchDemoIndex].style.outline = "2px solid #2e7d32";
        cards[searchDemoIndex].scrollIntoView({ behavior: "smooth", block: "center" });
    };
};

renderCart();
updateCartBadge();
setupSearchIcon();