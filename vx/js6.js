import { getApplicants, delApplicant } from "./data.js";
import { markOn } from "./dom.js";

markOn("applicants");

const tableBody = document.getElementById("tableBody");

function buildRow(applicant) {
  return (
    "<tr>" +
    "<td>" + applicant.firstName + " " + applicant.lastName + "</td>" +
    "<td>" + applicant.role + "</td>" +
    "<td>" + applicant.email + "</td>" +
    "<td>" + applicant.location + "</td>" +
    "<td>" +
    "<a class='link' href='./index7.html?id=" + applicant.id + "'>edit</a> " +
    "<a class='link' href='./index8.html?id=" + applicant.id + "'>INFO</a> " +
    "<button class='link' data-id='" + applicant.id + "'>DELETE</button>" +
    "</td>" +
    "</tr>"
  );
}

function render() {
  const applicants = getApplicants();

  let rows = "";
  for (let i = 0; i < applicants.length; i++) {
    rows += buildRow(applicants[i]);
  }
  tableBody.innerHTML = rows || "<tr><td colspan='5'>No applicants yet.</td></tr>";
}

tableBody.addEventListener("click", function (e) {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;

  delApplicant(Number(btn.dataset.id));
  render();
});

render();
