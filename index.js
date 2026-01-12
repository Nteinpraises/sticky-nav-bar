const navbarEl=document.querySelector(".navbar");
const btnEl=document.querySelector(".btn")

console.log(navbarEl.offsetHeight);

console.log(btnEl.offsetTop);


window.addEventListener("scroll", ()=>{
       if (window.scrollY>btnEl.offsetTop-navbarEl.offsetHeight-50) {
            navbarEl.classList.add("active")
       } else {
        navbarEl.classList.remove("active")
       }
})