let user=JSON.parse(localStorage.getItem("userInfo"))


let box=document.querySelector(".box")
box.innerHTML=`
<img src="${user.avatar}" alt="">
<h1>${user.name}</h1>
<p>${user.email}</p>
<button class="close">Back</button>
`

let back=box.querySelector(".close")
back.onclick=()=>{
    location.href="../index.html"
}
