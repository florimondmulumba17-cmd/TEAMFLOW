const search=document.querySelector("#search")
const users=document.querySelectorAll(".user")
let filtreDepartement = document.querySelector("#select-departement");
let usersDepartement = document.querySelectorAll(".user");
let filtrePoste = document.querySelector("#select-poste");
let usersPoste = document.querySelectorAll(".user");

search.addEventListener("keyup", function(){
    let valeur= search.value.toLowerCase();

    users.forEach(user =>{
        let nom=user.textContent.toLowerCase();

        if(nom.includes(valeur)){
            user.style.display="block";
        }else{
            user.style.display="none";
        }
        user.removeAttribute('data-aos');
        user.classList.remove('aos-init', 'aos-animate');
    })
})

filtreDepartement.addEventListener("change", () => {

    let valeur = filtreDepartement.value;

    usersDepartement.forEach(user => {

        let departement = user.dataset.departement;

        if (valeur === "all" || departement === valeur) {
            user.style.display = "block";
        } else {
            user.style.display = "none"; 
        }
        user.removeAttribute('data-aos');
        user.classList.remove('aos-init', 'aos-animate');
    });

});

filtrePoste.addEventListener("change", () => {

    let valeur = filtrePoste.value;

    usersPoste.forEach(user => {

        let post = user.dataset.post;

        if (valeur === "all" || post === valeur) {
            user.style.display = "block";
        } else {
            user.style.display = "none";
            user.removeAttribute('data-aos'); 
            user.classList.remove('aos-init', 'aos-animate'); 
        }

    });

});
