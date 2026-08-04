import { get, post, edit, del } from "./api.js";
import {
  showJobs,
  search,
  sort,
  pagination,
  toggleInfo,
  openModal,
  closeModal,
  getModalValues,
} from "./dom.js";

let jobs = [];
let page = 1;
let editingId = null; 

const searchBox = document.getElementById("search");
const sortBox = document.getElementById("sort");
const grid = document.getElementById("grid");

function render() {
  let list = search(jobs, searchBox.value);
  list = sort(list, sortBox.value);

  const result = pagination(list, page);
  page = result.page;

  showJobs(result.items);
}

async function start() {
  jobs = await get();
  render();
}

document.getElementById("addBtn").addEventListener("click", () => {
  editingId = null;
  openModal(null);
});

document.getElementById("modalCancelBtn").addEventListener("click", closeModal);

document.getElementById("modalSaveBtn").addEventListener("click", async () => {
  const values = getModalValues();

  if (!values.title) {
    alert("Title is required.");
    return;
  }

  if (editingId === null) {
    const newJob = await post(values);
    jobs.push(newJob);
  } else {
    const updated = await edit(editingId, values);
    const job = jobs.find((j) => j.id === editingId);
    job.title = updated.title;
    job.desc = updated.desc;
    job.level = updated.level;
  }

  closeModal();
  render();
});

document.getElementById("prevBtn").addEventListener("click", () => {
  page -= 1;
  render();
});

document.getElementById("nextBtn").addEventListener("click", () => {
  page += 1;
  render();
});

searchBox.addEventListener("input", () => {
  page = 1;
  render();
});

sortBox.addEventListener("change", render);

grid.addEventListener("click", async (e) => {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const act = btn.dataset.act;
  const job = jobs.find((j) => j.id === id);

  if (act === "info") {
    toggleInfo(id);
  }

  if (act === "edit") {
    editingId = id;
    openModal(job);
  }

  if (act === "del") {
    await del(id);
    jobs = jobs.filter((j) => j.id !== id);
    render();
  }
});

start();
