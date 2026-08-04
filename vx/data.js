
export let jobs = [
  { id: 1, title: "C# Developer", category: "Backend", level: "Middle", location: "Dushanbe", closingDate: "29/11/2023", phone: "558700900", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", essential: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", desirable: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", benefits: "Health insurance, flexible hours." },
  { id: 2, title: "Javascript developer", category: "Frontend", level: "Junior", location: "Dushanbe", closingDate: "19/10/2023", phone: "558700900", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", essential: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", desirable: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", benefits: "Health insurance, flexible hours." },
  { id: 3, title: "Senior Frontend Developer", category: "Frontend", level: "Senior", location: "Dushanbe", closingDate: "18/12/2023", phone: "558700900", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", essential: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", desirable: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", benefits: "Health insurance, flexible hours." },
  { id: 4, title: "Middle Frontend Developer", category: "Frontend", level: "Middle", location: "Dushanbe", closingDate: "30/09/2023", phone: "558700900", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", essential: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", desirable: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", benefits: "Health insurance, flexible hours." },
  { id: 5, title: "Backend Engineer", category: "Backend", level: "Senior", location: "London", closingDate: "21/09/2023", phone: "558700900", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", essential: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", desirable: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", benefits: "Health insurance, flexible hours." },
  { id: 6, title: "C++ developer", category: "Backend", level: "Senior", location: "Dushanbe", closingDate: "15/11/2023", phone: "558700900", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", essential: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", desirable: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", benefits: "Health insurance, flexible hours." },
  { id: 7, title: "Middle C# Developer", category: "Backend", level: "Middle", location: "Dushanbe", closingDate: "05/12/2023", phone: "558700900", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", essential: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", desirable: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", benefits: "Health insurance, flexible hours." },
  { id: 8, title: "React developer", category: "Frontend", level: "Junior", location: "Rio de Janero", closingDate: "30/09/2023", phone: "558700900", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", essential: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", desirable: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", benefits: "Health insurance, flexible hours." },
];

export let applicants = [
  { id: 1, jobId: 1, firstName: "Prabodhan", lastName: "F", email: "prabodhan@gmail.com", phone: "558700900", location: "India", address: "12 Main Street, Mumbai, India", role: "C# Developer", coverLetter: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { id: 2, jobId: 2, firstName: "Xin", lastName: "Yue", email: "xinyue@gmail.com", phone: "558700900", location: "Kansas, USA", address: "9 Alba Tower, Wichita, Kansas", role: "Backend dev", coverLetter: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { id: 3, jobId: 3, firstName: "Lloyd", lastName: "J", email: "lloydj@gmail.com", phone: "558700900", location: "California", address: "5 Sunset Blvd, Los Angeles", role: "Frontend dev", coverLetter: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { id: 4, jobId: 5, firstName: "Ceiran", lastName: "Mayo", email: "ceiranmayo@gmail.com", phone: "558700900", location: "London", address: "21 Baker Street, London", role: "Backend dev", coverLetter: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { id: 5, jobId: 8, firstName: "Thumbiko", lastName: "J", email: "thumbikoj@gmail.com", phone: "558700900", location: "Rio de Janero", address: "100 Copacabana Ave, Rio de Janero", role: "Frontend dev", coverLetter: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
];

let nextJobId = 9;
let nextApplicantId = 6;


export function get() {
  return jobs;
}

export function getOne(id) {
  return jobs.find(function (j) { return j.id === id; });
}

export function post(job) {
  job.id = nextJobId;
  nextJobId = nextJobId + 1;
  jobs.push(job);
  return job;
}

export function edit(id, data) {
  const job = getOne(id);
  job.title = data.title;
  job.closingDate = data.closingDate;
  job.category = data.category;
  job.level = data.level;
  job.phone = data.phone;
  job.location = data.location;
  job.description = data.description;
  job.essential = data.essential;
  job.desirable = data.desirable;
  job.benefits = data.benefits;
  return job;
}

export function del(id) {
  jobs = jobs.filter(function (j) { return j.id !== id; });
}

// ===== APPLICANTS =====

export function getApplicants() {
  return applicants;
}

export function getApplicant(id) {
  return applicants.find(function (a) { return a.id === id; });
}

export function postApplicant(applicant) {
  applicant.id = nextApplicantId;
  nextApplicantId = nextApplicantId + 1;
  applicants.push(applicant);
  return applicant;
}

export function delApplicant(id) {
  applicants = applicants.filter(function (a) { return a.id !== id; });
}
