import { getOne, postApplicant } from "./data.js";

const params = new URLSearchParams(window.location.search);
const jobId = Number(params.get("jobId"));
const job = getOne(jobId);

if (job) {
  document.getElementById("crumbNow").textContent = job.title;
  document.getElementById("cancelBtn").href = "./index1.html?id=" + jobId;
}

document.getElementById("saveBtn").addEventListener("click", function () {
  const applicant = {
    jobId: jobId,
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    location: document.getElementById("location").value,
    address: document.getElementById("address").value,
    role: job ? job.title : "",
    coverLetter: "",
  };

  if (!applicant.firstName || !applicant.email) {
    alert("Please fill in at least the first name and email.");
    return;
  }

  postApplicant(applicant);
  window.location.href = "./index1.html?id=" + jobId;
});
