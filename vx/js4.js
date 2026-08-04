import { get, getApplicants } from "./data.js";
import { markOn } from "./dom.js";

markOn("admin");

const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");
const pageBar = document.getElementById("pageBar");

const perPage = 5;
let page = 1;
const allJobs = get();
const allApplicants = getApplicants();

function findApplicantName(jobId) {
  const applicant = allApplicants.find(function (a) { return a.jobId === jobId; });
  if (!applicant) return "-";
  return applicant.firstName + " " + applicant.lastName.charAt(0);
}

function search(jobs, text) {
  if (text === "") return jobs;
  const lower = text.toLowerCase();
  return jobs.filter(function (job) { return job.title.toLowerCase().includes(lower); });
}

function paginate(list) {
  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  if (page > totalPages) page = totalPages;
  const start = (page - 1) * perPage;
  return { items: list.slice(start, start + perPage), totalPages: totalPages };
}

function buildRow(job) {
  return (
    "<tr>" +
    "<td>" + job.title + "</td>" +
    "<td>" + job.category + "</td>" +
    "<td>" + job.level + "</td>" +
    "<td>" + job.location + "</td>" +
    "<td>" + job.phone + "</td>" +
    "<td><span class='tag2'>" + findApplicantName(job.id) + "</span></td>" +
    "<td>" + job.closingDate + "</td>" +
    "<td><a class='link' href='./index5.html?id=" + job.id + "'>✎ EDIT</a></td>" +
    "</tr>"
  );
}

function buildPageBar(totalPages) {
  let html = "";
  for (let i = 1; i <= totalPages; i++) {
    const onClass = i === page ? " on" : "";
    html += "<button class='" + onClass.trim() + "' data-page='" + i + "'>" + i + "</button>";
  }
  pageBar.innerHTML = html;
}

function render() {
  const filtered = search(allJobs, searchInput.value);
  const result = paginate(filtered);

  let rows = "";
  for (let i = 0; i < result.items.length; i++) {
    rows += buildRow(result.items[i]);
  }
  tableBody.innerHTML = rows || "<tr><td colspan='8'>No jobs found.</td></tr>";

  buildPageBar(result.totalPages);
}

searchInput.addEventListener("input", function () {
  page = 1;
  render();
});

pageBar.addEventListener("click", function (e) {
  const btn = e.target.closest("button[data-page]");
  if (!btn) return;
  page = Number(btn.dataset.page);
  render();
});

render();
