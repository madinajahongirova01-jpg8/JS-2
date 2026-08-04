const grid = document.getElementById("grid");
const pageLabel = document.getElementById("pageLabel");
const perPage = 4;

function showJob(job) {
  const card = document.createElement("div");
  card.className = "card";

  const badgeClass = job.level.toLowerCase();

  card.innerHTML = `
    <h3>${job.title}</h3>
    <p>${job.desc}</p>
    <span class="badge ${badgeClass}">${job.level}</span>

    <div class="actions">
      <button data-act="edit" data-id="${job.id}">Edit</button>
      <button data-act="del" data-id="${job.id}">Delete</button>
      <button data-act="info" data-id="${job.id}">Info</button>
    </div>

    <div class="info-box hidden" id="info-${job.id}">
      <p><b>Title:</b> ${job.title}</p>
      <p><b>Description:</b> ${job.desc}</p>
      <p><b>Level:</b> ${job.level}</p>
    </div>
  `;

  grid.appendChild(card);
}

export function showJobs(list) {
  grid.innerHTML = "";
  list.forEach(showJob);
}

export function toggleInfo(id) {
  document.getElementById(`info-${id}`).classList.toggle("hidden");
}


export function search(list, text) {
  if (!text) return list;
  return list.filter((job) => job.title.toLowerCase().includes(text.toLowerCase()));
}

export function sort(list, type) {
  const result = list.slice();
  if (type === "az") result.sort((a, b) => a.title.localeCompare(b.title));
  if (type === "za") result.sort((a, b) => b.title.localeCompare(a.title));
  return result;
}

export function pagination(list, page) {
  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * perPage;

  pageLabel.textContent = `${safePage} / ${totalPages}`;

  return {
    items: list.slice(start, start + perPage),
    page: safePage,
    totalPages,
  };
}


const overlay = document.getElementById("overlay");
const modalHeading = document.getElementById("modalHeading");
const modalTitleInput = document.getElementById("modalTitleInput");
const modalDescInput = document.getElementById("modalDescInput");
const modalLevelInput = document.getElementById("modalLevelInput");

export function openModal(job) {
  modalHeading.textContent = job ? "Edit Job" : "Add New Job";
  modalTitleInput.value = job ? job.title : "";
  modalDescInput.value = job ? job.desc : "";
  modalLevelInput.value = job ? job.level : "Junior";

  overlay.classList.add("open");
  modalTitleInput.focus();
}

export function closeModal() {
  overlay.classList.remove("open");
}

export function getModalValues() {
  return {
    title: modalTitleInput.value.trim(),
    desc: modalDescInput.value.trim(),
    level: modalLevelInput.value,
  };
}
