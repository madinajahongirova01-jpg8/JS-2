import { getOne } from "./data.js";
import { getId } from "./dom.js";

const id = getId();
const job = getOne(id);

if (!job) {
  document.getElementById("title").textContent = "Job not found (id=" + id + ")";
} else {
  document.title = job.title;
  document.getElementById("title").textContent = job.title;
  document.getElementById("crumbNow").textContent = job.title;

  document.getElementById("closing").textContent = job.closingDate;
  document.getElementById("category").textContent = job.category;
  document.getElementById("level").textContent = job.level;
  document.getElementById("location").textContent = job.location;

  document.getElementById("desc").textContent = job.description;
  document.getElementById("essential").textContent = job.essential;
  document.getElementById("desirable").textContent = job.desirable;

  document.getElementById("applyBtn").href = "./index2.html?jobId=" + job.id;
}
