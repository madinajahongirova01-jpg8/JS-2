import { getUsers, searchUsers } from "./api.js";

getUsers();

let search = document.getElementById("search");
search.oninput = () => {
  searchUsers(search.value);
};
