// Mock data — маълумоти корҳо дар хотираи браузер.
// Сервер лозим нест, бинобар ин ҳеч хатои "connection refused" намешавад.
let jobs = [
  { id: 1, title: "Software Engineer", desc: "Build web apps.", level: "Senior" },
  { id: 2, title: "Backend Engineer", desc: "Build APIs.", level: "Mid" },
  { id: 3, title: "Frontend Developer", desc: "Build UI.", level: "Junior" },
  { id: 4, title: "DevOps Engineer", desc: "Manage servers.", level: "Senior" },
  { id: 5, title: "UI Designer", desc: "Design screens.", level: "Mid" },
  { id: 6, title: "QA Engineer", desc: "Test software.", level: "Junior" },
];

let nextId = 7;

// get() - returns all jobs (a copy of the array)
export async function get() {
  return jobs.slice();
}

// post() - adds a new job, gives it an id
export async function post(job) {
  job.id = nextId;
  nextId = nextId + 1;
  jobs.push(job);
  return job;
}

// edit() - updates a job by id
export async function edit(id, newData) {
  for (let i = 0; i < jobs.length; i++) {
    if (jobs[i].id === id) {
      jobs[i].title = newData.title;
      jobs[i].desc = newData.desc;
      jobs[i].level = newData.level;
      return jobs[i];
    }
  }
}

// del() - deletes a job by id (named del, "delete" is a reserved word)
export async function del(id) {
  jobs = jobs.filter(function (j) { return j.id !== id; });
}
