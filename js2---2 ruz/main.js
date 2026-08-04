///////////1
 let kart = [
    {
        photo: "./img/product_1.jpg",
        nom: "Sofa set",
        id:1
 },
    {
        photo: "./img/product_2.jpg",
        nom: "Emperor Bed",
         id:2
 },
    {
        photo: "./img/product_3.jpg",
        nom: "Enternment Center",
         id:3
 },
    {
        photo: "./img/product_4.jpg",
        nom: "Leather Sofa",
         id:4
 },
]
////////2


const box = document.querySelector('.box')

function showw(product){

box.innerHTML=""
product.forEach((kart) =>{
    const card = document.createElement('div')
     card.className = 'card' 
    card.innerHTML = `
    <div class="img">
    <img src="${kart.photo}" alt="">  
    <h4>${kart.nom}</h4>  
</div>
<div class="all-icon">
   <p class="dalete"><svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E11D48" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg></p>
   <p class="edit"><svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1F2937" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></p>
   <p>69.99</p>
   <p><svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1F2937" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="m9 12 2 2 4-4"/></svg></p>
   <p><svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1F2937" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg></p>
</div>`

   box.append(card)
})
}
showw(kart)