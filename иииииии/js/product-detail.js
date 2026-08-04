
import { products } from "./products-data.js";
import { initCartUI, addToCart } from "./cart.js";

initCartUI();

const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

const product = products.find((p) => p.id === id);

if (product) {
  document.getElementById("breadcrumbName").textContent = product.name;
  document.getElementById("productImage").src = product.image;
  document.getElementById("productImage").alt = product.name;
  document.getElementById("productName").textContent = product.name;
  document.getElementById("productCompany").textContent = product.company;
  document.getElementById("productPrice").textContent = `$${product.price.toFixed(2)}`;
  document.getElementById("productDesc").textContent = product.desc;

  document.getElementById("addToCartBtn").addEventListener("click", () => {
    addToCart(product);
  });
}

document.querySelectorAll(".swatch").forEach((swatch) => {
  swatch.addEventListener("click", () => {
    document.querySelectorAll(".swatch").forEach((s) => s.classList.remove("active"));
    swatch.classList.add("active");
  });
});
