
const plus  = document.querySelector(".plus")
const reset = document.querySelector(".reset")
const minus = document.querySelector(".minus")
const count = document.querySelector(".cnt")
const all1 = document.querySelector(".all1")

 let number = 0

plus.onclick = () => {
  number++
  count.textContent = number
  all1.style.border="4px solid green"
}

minus.onclick = () => {
  number--
  count.textContent = number
    all1.style.border="4px solid red"
}

reset.onclick = () => {
  number = 0
  count.textContent = number
      all1.style.border="none"  
}