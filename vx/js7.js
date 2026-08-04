import { getApplicant } from "./data.js";
import { getId } from "./dom.js";

const id = getId();
const applicant = getApplicant(id);

if (applicant) {
  document.getElementById("avatar").textContent = applicant.firstName.charAt(0);
  document.getElementById("name").textContent = applicant.firstName + " " + applicant.lastName;
  document.getElementById("role").textContent = applicant.role;

  document.getElementById("firstName").value = applicant.firstName;
  document.getElementById("lastName").value = applicant.lastName;
  document.getElementById("email").value = applicant.email;
  document.getElementById("phone").value = applicant.phone;
  document.getElementById("location").value = applicant.location;
  document.getElementById("address").value = applicant.address;
  document.getElementById("coverLetter").textContent = applicant.coverLetter;

  document.getElementById("respondBtn").addEventListener("click", function () {
    window.location.href = "mailto:" + applicant.email;
  });
}
