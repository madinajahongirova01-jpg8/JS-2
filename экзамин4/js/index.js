const url = "http://localhost:3000/jobs1";
const grid = document.querySelector("#ProductGrid");

let allProducts = [];
let currentPage = 1;
let perPage = 6;
let activeCategory = null;
let maxPrice = 1230;

const categoryMap = {
    "House Plants": "House Plants",
    "Potter Plants": "Potter Plants",
    "Seeds": "Seeds",
    "Small Plants": "Small Plants",
    "Big Plants": "Big Plants",
    "Succulents": "Succulents",
    "Trerariums": "Terrariums",
    "Gardening": "Gardening",
    "Accessories": "Accessories",
};

get();
updateBadge();
setupSidebar();
setupPriceRange();
setupSearch();
setupCartModal();

// GET PRODUCTS

async function get() {
    try {
        const result = await axios.get(url);
        allProducts = result.data;
        applyFilters();
    } catch (error) {
        console.log(error);
    }
}

// FILTERS 

function applyFilters() {

    const filtered = [];

    for (let i = 0; i < allProducts.length; i++) {

        const item = allProducts[i];

        let matchCategory = true;

        if (activeCategory) {
            matchCategory = item.category === activeCategory;
        }

        const matchPrice = item.price <= maxPrice;

        if (matchCategory && matchPrice) {
            filtered.push(item);
        }
    }

    currentPage = 1;
    renderPage(filtered);
}

//PAGINATION 

function renderPage(filtered) {

    const start = (currentPage - 1) * perPage;
    const pageItems = filtered.slice(start, start + perPage);

    render(pageItems);
    renderPagination(filtered);
}

// PRODUCTS

function render(products) {

    grid.innerHTML = "";

    if (products.length === 0) {
        grid.innerHTML = `
            <p style="padding:20px;color:#999;">
                пустооо
            </p>
        `;
        return;
    }

    for (let i = 0; i < products.length; i++) {

        const item = products[i];

        const card = document.createElement("div");
        card.className = "Card";

        card.innerHTML = `
            <img src="${item.thumbnail}" alt="${item.title}">
            <div class="CardInfo">
                <h4>${item.title}</h4>
                <span class="CardPrice">$${item.price}.00</span>
            </div>
        `;

        card.onclick = () => {
            window.location.href = "shop.html?id=" + item.id;
        };

        grid.appendChild(card);
    }
}

//PAGINATION 

function renderPagination(filtered) {

    const totalPages = Math.ceil(filtered.length / perPage) || 1;
    const pagBox = document.querySelector(".Pagination");

    pagBox.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {

        const span = document.createElement("span");
        span.innerText = i;

        if (i === currentPage) {
            span.className = "active";
        }

        span.onclick = () => {
            currentPage = i;
            renderPage(filtered);

            window.scrollTo({
                top: grid.offsetTop - 100,
                behavior: "smooth"
            });
        };

        pagBox.appendChild(span);
    }

    const next = document.createElement("span");
    next.innerText = "›";

    next.onclick = () => {

        if (currentPage < totalPages) {
            currentPage++;
            renderPage(filtered);

            window.scrollTo({
                top: grid.offsetTop - 100,
                behavior: "smooth"
            });
        }
    };

    pagBox.appendChild(next);
}









function setupSidebar() {

    const items = document.querySelectorAll(".CategoryList li");

    for (let i = 0; i < items.length; i++) {

        items[i].onclick = () => {

            for (let j = 0; j < items.length; j++) {
                items[j].classList.remove("active");
            }

            items[i].classList.add("active");

            const name = items[i]
                .querySelector("span")
                .innerText
                .trim();

            activeCategory = categoryMap[name] || name;

            applyFilters();
        };
    }
}

// PRICE FILTER  

function setupPriceRange() {

    const range = document.querySelector(".PriceBox input[type=range]");
    const priceText = document.querySelector(".PriceBox p");
    const filterBtn = document.querySelector(".BtnGreen");

    range.oninput = () => {
        maxPrice = Number(range.value);
        priceText.innerText = "Price: $39 — $" + maxPrice;
    };

    filterBtn.onclick = (e) => {
        e.preventDefault();
        applyFilters();
    };
}

//SEARCH

function setupSearch() {

    const searchBtn = document.querySelectorAll(".IconBtn")[0];
    const actions = document.querySelector(".Actions");

    const searchBox = document.createElement("input");
    searchBox.type = "text";
    searchBox.placeholder = "Ҷустуҷӯ...";
    searchBox.className = "SearchBox";

    actions.appendChild(searchBox);

    searchBtn.onclick = () => {
        searchBox.classList.toggle("show");

        if (searchBox.classList.contains("show")) {
            searchBox.focus();
        }
    };

    searchBox.oninput = () => {

        const keyword = searchBox.value.toLowerCase();
        const filtered = [];

        for (let i = 0; i < allProducts.length; i++) {

            const item = allProducts[i];

            if (item.title.toLowerCase().includes(keyword)) {
                filtered.push(item);
            }
        }

        currentPage = 1;
        renderPage(filtered);
    };
}





function updateBadge() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    let count = 0;

    for (let i = 0; i < cart.length; i++) {
        count += cart[i].qty;
    }

    document.querySelector(".Badge").innerText = count;
}

// CART MODAL

function setupCartModal() {

    const cartIcon = document.querySelectorAll(".IconBtn")[1];

    const cartDialog = document.createElement("dialog");
    cartDialog.className = "CartDialog";

    document.body.appendChild(cartDialog);

    cartIcon.onclick = () => {
        openCartModal(cartDialog);
    };
}

async function openCartModal(cartDialog) {

    const items = await getCartItems();

    renderCartModal(cartDialog, items);
    cartDialog.showModal();
}

// CART ITEMS

async function getCartItems() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const result = await axios.get(url);
    const data = result.data;

    const items = [];

    for (let i = 0; i < cart.length; i++) {

        for (let j = 0; j < data.length; j++) {

            if (cart[i].id == data[j].id) {

                items.push({
                    ...data[j],
                    qty: cart[i].qty
                });

            }
        }
    }

    return items;
}

// CART 

function renderCartModal(cartDialog, items) {

    let total = 0;

    for (let i = 0; i < items.length; i++) {
        total += items[i].price * items[i].qty;
    }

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

        <a href="cart.html">
            <button class="CartModalGo">
                Go to Cart
            </button>
        </a>
    `;
}