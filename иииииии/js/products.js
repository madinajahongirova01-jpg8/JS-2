
import { initCartUI } from "./cart.js";

initCartUI();

const searchInput = document.getElementById("searchInput");
const companyBoxes = document.querySelectorAll(".companyFilter");
const allBox = document.querySelector(".companyFilter[value='all']");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const cards = document.querySelectorAll(".product-card");

companyBoxes.forEach((box) => {
  box.addEventListener("change", () => {
    if (box === allBox) {
      if (allBox.checked) {
        companyBoxes.forEach((b) => { if (b !== allBox) b.checked = false; });
      }
    } else {
      if (box.checked) allBox.checked = false;
    }
    render();
  });
});

priceRange.addEventListener("input", () => {
  priceValue.textContent = priceRange.value;
  render();
});

searchInput.addEventListener("input", render);

function getSelectedCompanies() {
  if (allBox.checked) return null;
  const selected = [];
  companyBoxes.forEach((b) => {
    if (b !== allBox && b.checked) selected.push(b.value);
  });
  return selected;
}

function render() {
  const text = searchInput.value.trim().toLowerCase();
  const maxPrice = Number(priceRange.value);
  const companies = getSelectedCompanies();

  cards.forEach((card) => {
    const name = card.dataset.name;
    const company = card.dataset.company;
    const price = Number(card.dataset.price);

    const matchesText = !text || name.includes(text);
    const matchesPrice = price <= maxPrice;
    const matchesCompany = companies === null || companies.length === 0 || companies.includes(company);

    card.style.display = (matchesText && matchesPrice && matchesCompany) ? "" : "none";
  });
}
