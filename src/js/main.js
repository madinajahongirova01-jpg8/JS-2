import { getUsers } from "./api.js";

getUsers() 


const content = document.querySelector(".contetnt")

content.innerHTML = `
<p>${user.id}</p>
<img src = "${user.avatr}" />
<p>${user.fullName}</p>
`