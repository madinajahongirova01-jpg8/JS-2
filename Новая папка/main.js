import { get, post, edit, del } from "./api.js";
import { showUsers, search, sort, pagination, toggleInfo } from "./dom.js";

let jobs = [];
let page = 1;

const searchBox = document.getElementById("search");
const sortBox = document.getElementById("sort");
const grid = document.getElementById("grid");

// render() - the main function: get + search + sort + pagination + showUsers
function render() {
  let list = jobs;
  list = search(list, searchBox.value);
  list = sort(list, sortBox.value);

  const result = pagination(list, page);
  page = result.page;

  showUsers(result.items);
}

// start() - loads jobs and shows them
async function start() {
  jobs = await get();
  render();
}

// "Add job" button
document.getElementById("addBtn").addEventListener("click", async function () {
  const title = prompt("Title:");
  if (!title) return;
  const desc = prompt("Description:") || "";
  const level = prompt("Level (Junior/Mid/Senior):") || "Junior";

  try {
    const newJob = await post({ title: title, desc: desc, level: level });
    jobs.push(newJob);
    render();
  } catch (err) {
    alert("Could not add job. Is the server running?");
    console.error(err);
  }
});

// Prev / Next buttons
document.getElementById("prevBtn").addEventListener("click", function () {
  page = page - 1;
  render();
});

document.getElementById("nextBtn").addEventListener("click", function () {
  page = page + 1;
  render();
});

// Search box
searchBox.addEventListener("input", function () {
  page = 1;
  render();
});

// Sort select
sortBox.addEventListener("change", function () {
  render();
});

// Edit / Delete / Info buttons inside cards
grid.addEventListener("click", async function (e) {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const act = btn.dataset.act;
  const job = jobs.find(function (j) { return j.id === id; });

  if (act === "info") {
    toggleInfo(id);
  }

  if (act === "edit") {
    const newTitle = prompt("Title:", job.title);
    if (newTitle === null) return;
    const newDesc = prompt("Description:", job.desc);
    const newLevel = prompt("Level:", job.level);

    try {
      const updated = await edit(id, { title: newTitle, desc: newDesc, level: newLevel });
      job.title = updated.title;
      job.desc = updated.desc;
      job.level = updated.level;
      render();
    } catch (err) {
      alert("Could not save job.");
      console.error(err);
    }
  }

  if (act === "del") {
    try {
      await del(id);
      jobs = jobs.filter(function (j) { return j.id !== id; });
      render();
    } catch (err) {
      alert("Could not delete job.");
      console.error(err);
    }
  }
});

start();
