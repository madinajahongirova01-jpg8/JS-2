let url = "http://localhost:3000/jobs1";
let orderBox = document.querySelector(".OrderBox");
let placeOrderBtn = document.querySelector(".PlaceOrderBtn");
let thankYouModal = document.getElementById("ThankYouModal");

let closeBtn = thankYouModal.querySelector(".CloseBtn");
closeBtn.onclick = () => {
    thankYouModal.style.display = "none";
};

get();
updateBadge();

async function get() {
    try {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        let { data } = await axios.get(url);
        let items = cart
            .map((c) => {
                let product = data.find((p) => p.id == c.id);
                return { ...product, qty: c.qty };
            })
            .filter((item) => item.id);
        render(items);
    } catch (error) {
        console.error(error);
    }
}

function render(items) {
    let oldRows = orderBox.querySelectorAll(".OrderRow");
    oldRows.forEach((row) => row.remove());

    let couponLink = orderBox.querySelector(".CouponLink");

    items.forEach((item) => {
        let row = document.createElement("div");
        row.className = "OrderRow";
        row.innerHTML = `
            <img src="${item.thumbnail}" alt="${item.title}">
            <div>
                <div class="Name">${item.title} (x ${item.qty})</div>
                <div class="Sku">SKU: ${item.id}</div>
            </div>
            <div class="Sub">$${(item.price * item.qty).toFixed(2)}</div>
        `;
        couponLink.before(row);
    });

    let subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    let shipping = items.length ? 16 : 0;
    let total = subtotal + shipping;

    let totalsSpans = document.querySelectorAll(".TotalsRow span:last-child");
    totalsSpans[0].innerText = "$" + subtotal.toFixed(2);
    totalsSpans[2].innerText = "$" + shipping.toFixed(2);
    document.querySelector(".TotalsRow.final span:last-child").innerText = "$" + total.toFixed(2);

    fillModal(items, total);



    placeOrderBtn.onclick = () => {
        thankYouModal.style.display = "flex";
        localStorage.removeItem("cart");
        updateBadge();
    };
}

function fillModal(items, total) {
    let modalRows = document.querySelectorAll(".ModalOrderRow");
    items.forEach((item, index) => {
        if (modalRows[index]) {
            modalRows[index].querySelector("img").src = item.thumbnail;
            modalRows[index].querySelector(".Name").innerText = item.title + " (x " + item.qty + ")";
            modalRows[index].querySelector(".Sku").innerText = "SKU: " + item.id;
            modalRows[index].querySelector(".Sub").innerText = "$" + (item.price * item.qty).toFixed(2);
        }
    });

    document.querySelector(".ModalTotalRow.final span:last-child").innerText = total.toFixed(2);
}

function updateBadge() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelector(".Badge").innerText = count;
}




let cartIcon = document.querySelector(".Badge").closest(".IconBtn");
let cartDialog = document.createElement("dialog");
cartDialog.className = "CartDialog";
document.body.appendChild(cartDialog);

cartIcon.onclick = () => {
    openCartModal();
    cartDialog.showModal();
};

async function openCartModal() {
    try {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        let { data } = await axios.get(url);
        let items = cart
            .map((c) => {
                let product = data.find((p) => p.id == c.id);
                return product ? { ...product, qty: c.qty } : null;
            })
            .filter((item) => item);
        renderCartModal(items);
    } catch (error) {
        console.error(error);
    }
}

function renderCartModal(items) {
    let total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartDialog.innerHTML = `
        <div class="CartModalHead">
            <h3>Cart</h3>
            <button class="CartModalClose">✕</button>
        </div>
        <div class="CartModalBody"></div>
        <div class="CartModalTotal">
            <span>Total</span>
            <span>$${total.toFixed(2)}</span>
        </div>
        <a href="cart.html"><button class="CartModalGo">Go to Cart</button></a>
    `;

    let body = cartDialog.querySelector(".CartModalBody");

    if (items.length === 0) {
        body.innerHTML = `<p class="CartModalEmpty">пусто😭😭😭</p>`;
    }

    items.forEach((item) => {
        let row = document.createElement("div");
        row.className = "CartModalRow";
        row.innerHTML = `
            <img src="${item.thumbnail}" alt="${item.title}">
            <div class="CartModalInfo">
                <h4>${item.title}</h4>
                <p>$${item.price}.00</p>
            </div>
            <div class="QtyBox">
                <button class="Minus">−</button>
                <span>${item.qty}</span>
                <button class="Plus">+</button>
            </div>
            <button class="CartModalDelete">🗑</button>
        `;

        row.querySelector(".Minus").onclick = () => changeCartQty(item.id, -1);
        row.querySelector(".Plus").onclick = () => changeCartQty(item.id, 1);
        row.querySelector(".CartModalDelete").onclick = () => removeCartItem(item.id);

        body.appendChild(row);
    });

    cartDialog.querySelector(".CartModalClose").onclick = () => cartDialog.close();
}

function changeCartQty(id, diff) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let item = cart.find((c) => c.id == id);
    if (item) {
        item.qty += diff;
        if (item.qty < 1) item.qty = 1;
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    openCartModal();
    updateBadge();
}

function removeCartItem(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter((c) => c.id != id);
    localStorage.setItem("cart", JSON.stringify(cart));
    openCartModal();
    updateBadge();
}