
const card = document.querySelector(".card")

const card1 = document.createElement("h2")
card1.textContent = "Photo Card"

const img = document.createElement("img")
img.src = "https://www.w3schools.com/css/img_5terre.jpg"

const card2 = document.createElement("p")
card2.textContent = "The Italian / Austrian Alps"

card.appendChild(card1)
card.appendChild(img)
card.appendChild(card2)
