const nav=document.querySelector(".nav-btn")
const sun=document.querySelector("#soleil")
const moon=document.querySelector("#lune")

if(localStorage.getItem("nav-btn")==='dark-mode'){
    document.body.classList.add('dark-mode')
}

nav.addEventListener("click", function(){
    document.body.classList.toggle('dark-mode')
    
    if (document.body.classList.contains('dark-mode')) {
        moon.style.display = 'none';
        sun.style.display = 'inline';  
        localStorage.setItem("nav-btn", "dark-mode")
    } else {
        moon.style.display = 'inline'
        sun.style.display = 'none'; 
        localStorage.setItem("nav-btn", "mode-clair")
    }
})