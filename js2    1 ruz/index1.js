
const btn = document.querySelector('.click')
const color = document.querySelector('.color')

const colors = ['#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9', '#BAE1FF']
const names  = ['pink',    'orange',  'yellow',  'green',   'blue']
btn.onclick = () => {
    const i = ~~(Math.random()*colors.length)
    document.body.style.background=colors[i]
    color.textContent = names[i]   
}
