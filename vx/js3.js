import { get } from "./data.js";
import { markOn, showCards } from "./dom.js";

markOn("search");

const grid = document.getElementById("grid");
const categorySelect = document.getElementById("categorySelect");
const levelSelect = document.getElementById("levelSelect");
const allJobs = get();

function filterJobs(jobs, category, level) {
  let result = jobs;

  if (category !== "all") {
    result = result.filter(function (job) { return job.category === category; });
  }

  if (level !== "all") {
    result = result.filter(function (job) { return job.level === level; });
  }

  return result;
}

function render() {
  showCards(grid, filterJobs(allJobs, categorySelect.value, levelSelect.value));
}

categorySelect.addEventListener("change", render);
levelSelect.addEventListener("change", render);

render();
