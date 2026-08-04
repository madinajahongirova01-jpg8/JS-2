

const lamp = document.querySelector(".lamp")
const click = document.querySelector(".click")

click.onclick = () => {
    if(lamp.alt == 'off'){
        lamp.src = 'https://www.w3schools.com/js/pic_bulbon.gif'
        lamp.alt = 'on'
        click.textContent = 'off'
    }
    else{
        lamp.src = 'https://www.w3schools.com/js/pic_bulboff.gif'
        lamp.alt = 'off'
        click.textContent = 'on'
    }
}
