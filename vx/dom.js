export function markOn(pageName) {
  const links = document.querySelectorAll(".side a");
  for (let i = 0; i < links.length; i++) {
    if (links[i].dataset.page === pageName) {
      links[i].classList.add("on");
    }
  }
}

export function buildCard(job) {
  return (
    "<div class='card'>" +
    "<div class='top'>" +
    "<h3>" + job.title + "</h3>" +
    "<span class='pill'>" + job.level + "</span>" +
    "</div>" +
    "<div class='cat'>" + job.category + "</div>" +
    "<div class='bottom'>" +
    "<a class='btn blue' href='./index1.html?id=" + job.id + "'>SEE MORE</a>" +
    "<span class='loc'>" + job.location + "</span>" +
    "</div>" +
    "</div>"
  );
}

export function showCards(box, jobs) {
  if (jobs.length === 0) {
    box.innerHTML = "<div class='empty'></div>";
    return;
  }

  let html = "";
  for (let i = 0; i < jobs.length; i++) {
    html += buildCard(jobs[i]);
  }
  box.innerHTML = html;
}

export function getId() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get("id"));
}
