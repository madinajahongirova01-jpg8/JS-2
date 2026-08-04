import { getOne, post, edit } from "./data.js";
import { getId } from "./dom.js";

const id = getId();
const isEdit = Boolean(id);

function fillForm(job) {
  document.getElementById("title").value = job.title;
  document.getElementById("closingDate").value = job.closingDate;
  document.getElementById("category").value = job.category;
  document.getElementById("level").value = job.level;
  document.getElementById("phone").value = job.phone;
  document.getElementById("location").value = job.location;
  document.getElementById("description").value = job.description;
  document.getElementById("essential").value = job.essential;
  document.getElementById("desirable").value = job.desirable;
  document.getElementById("benefits").value = job.benefits;
}

function readForm() {
  return {
    title: document.getElementById("title").value,
    closingDate: document.getElementById("closingDate").value,
    category: document.getElementById("category").value,
    level: document.getElementById("level").value,
    phone: document.getElementById("phone").value,
    location: document.getElementById("location").value,
    description: document.getElementById("description").value,
    essential: document.getElementById("essential").value,
    desirable: document.getElementById("desirable").value,
    benefits: document.getElementById("benefits").value,
  };
}

if (isEdit) {
  document.getElementById("crumbNow").textContent = "Edit job";
  fillForm(getOne(id));
}

document.getElementById("saveBtn").addEventListener("click", function () {
  const data = readForm();

  if (!data.title) {
    alert("Please enter a title.");
    return;
  }

  if (isEdit) {
    edit(id, data);
  } else {
    post(data);
  }

  window.location.href = "./index4.html";
});
