import { getApplicant } from "./data.js";
import { getId } from "./dom.js";

const id = getId();
const applicant = getApplicant(id);

if (applicant) {
  document.getElementById("name").textContent = applicant.firstName + " " + applicant.lastName;
  document.getElementById("role").textContent = applicant.role;
  document.getElementById("email").textContent = applicant.email;
  document.getElementById("phone").textContent = applicant.phone;
  document.getElementById("location").textContent = applicant.location;
  document.getElementById("address").textContent = applicant.address;
  document.getElementById("coverLetter").textContent = applicant.coverLetter;
}
