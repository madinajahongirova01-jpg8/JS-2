const grid = document.getElementById("grid");
const pageLabel = document.getElementById("pageLabel");
const perPage = 4;

// showUser() - builds and shows one card
export function showUser(job) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML =
    "<h3>" + job.title + "</h3>" +
    "<p>" + job.desc + "</p>" +
    "<span class='badge'>" + job.level + "</span>" +
    "<div class='actions'>" +
    "<button data-act='edit' data-id='" + job.id + "'>Edit</button>" +
    "<button data-act='del' data-id='" + job.id + "'>Delete</button>" +
    "<button data-act='info' data-id='" + job.id + "'>Info</button>" +
    "</div>" +
    "<div class='info-box hidden' id='info-" + job.id + "'>" +
    "<p><b>Title:</b> " + job.title + "</p>" +
    "<p><b>Description:</b> " + job.desc + "</p>" +
    "<p><b>Level:</b> " + job.level + "</p>" +
    "</div>";

  grid.appendChild(card);
}

// showUsers() - clears the grid and shows a whole list of cards
export function showUsers(list) {
  grid.innerHTML = "";
  for (let i = 0; i < list.length; i++) {
    showUser(list[i]);
  }
}

// toggleInfo() - shows/hides the info box inside a card
export function toggleInfo(id) {
  const box = document.getElementById("info-" + id);
  box.classList.toggle("hidden");
}

// search() - filter jobs by title
export function search(list, text) {
  if (text === "") return list;
  let result = [];
  for (let i = 0; i < list.length; i++) {
    if (list[i].title.toLowerCase().includes(text.toLowerCase())) {
      result.push(list[i]);
    }
  }
  return result;
}

// sort() - sort jobs by title
export function sort(list, type) {
  let result = list.slice();
  if (type === "az") {
    result.sort(function (a, b) { return a.title.localeCompare(b.title); });
  }
  if (type === "za") {
    result.sort(function (a, b) { return b.title.localeCompare(a.title); });
  }
  return result;
}

// pagination() - cuts the list into the current page
export function pagination(list, page) {
  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  if (page > totalPages) page = totalPages;
  const start = (page - 1) * perPage;
  const pageItems = list.slice(start, start + perPage);
  pageLabel.textContent = page + " / " + totalPages;
  return { items: pageItems, page: page, totalPages: totalPages };
}
