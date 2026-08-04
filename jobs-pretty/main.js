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
let editingId = null; // null = тарзи "иловакунӥ", рамзе = тарзи "таҷрир"

const searchBox = document.getElementById("search");
const sortBox = document.getElementById("sort");
const grid = document.getElementById("grid");

// render() - функсияи асосӣ: гирифтан + ҷустуҷӧ + тартиб + саҷифабандӣ + намоиш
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

// ---------- "Add job" тугма ----------
document.getElementById("addBtn").addEventListener("click", () => {
  editingId = null;
  openModal(null);
});

// ---------- Тугмаҷои Cancel / Save дар попап ----------
document.getElementById("modalCancelBtn").addEventListener("click", closeModal);

document.getElementById("modalSaveBtn").addEventListener("click", async () => {
  const values = getModalValues();

  if (!values.title) {
    alert("Title is required.");
    return;
  }

  if (editingId === null) {
    // тарзи иловакунӥ
    const newJob = await post(values);
    jobs.push(newJob);
  } else {
    // тарзи таҷрир
    const updated = await edit(editingId, values);
    const job = jobs.find((j) => j.id === editingId);
    job.title = updated.title;
    job.desc = updated.desc;
    job.level = updated.level;
  }

  closeModal();
  render();
});

// ---------- Pagination тугмаҷо ----------
document.getElementById("prevBtn").addEventListener("click", () => {
  page -= 1;
  render();
});

document.getElementById("nextBtn").addEventListener("click", () => {
  page += 1;
  render();
});

// ---------- Search / Sort ----------
searchBox.addEventListener("input", () => {
  page = 1;
  render();
});

sortBox.addEventListener("change", render);

// ---------- Тугмаҷои дар дохили ҳар корт (Edit / Delete / Info) ----------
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
