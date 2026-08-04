
const users = [{
    avatar:"./img/man-avatar-positive-personage-smiling-260nw-2692286781.webp",
    name: "Ally Rpearson",
    Familiya: "Web Developer",
},{
     avatar:"./img/man-avatar-positive-personage-smiling-260nw-2692286781.webp",
    name: "Ally Rpearson",
    Familiya: "Web Developer",
},{
     avatar:"./img/man-avatar-positive-personage-smiling-260nw-2692286781.webp",
    name: "Ally Rpearson",
    Familiya: "Web Developer",
}]
let body = document.querySelector('body')
let all = document.createElement('div')

users.forEach(item => {
    let kart = document.createElement('div')
    kart.innerHTML = `
    <div>
   <img src="./img/facebook.png" alt="" class = "icon" style = "width: 24px">
<img src="./img/twitter.png" alt="" class = "icon" style = "width: 24px">
<img src="./img/github.png" alt="" class = "icon" style = "width: 24px">
    </div>
    <img src="${item.avatar}" alt="">
    <h1>${item.name}</h1>
    <h3>${item.Familiya}</h3>
     <img src="./img/stars.png" alt="" style = "width: 230px">
     <button>About Me</button>
     <button>Hire Me</button>
     `
     
    all.append(kart)
    body.append(all)

    kart.style.backgroundColor= "white"
    kart.style.display="flex"
    kart.style.flexDirection="column"
    kart.style.alignItems="center"
    kart.style.padding="20px"
    kart.style.borderRadius="20px"
    let button = kart.querySelector('button')
    button.style.backgroundColor= "blueviolet"
})
all.style.display = "flex"
all.style.gap = "20px"
body.style.backgroundColor= "blueviolet"
