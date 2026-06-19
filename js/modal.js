const bars=document.querySelector("#bars")
const modal=document.querySelector(".nav-links-modal")
const closenav=document.querySelector("#close")

bars.addEventListener('click', () => {
    modal.classList.add('active')
})

closenav.addEventListener('click', () => {
    modal.classList.remove('active')
})

window.addEventListener('click', function(e){
    if(e.target===modal){
        modal.classList.remove('active')
    }
})