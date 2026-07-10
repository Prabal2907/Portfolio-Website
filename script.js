const menu = document.querySelector(".nav_toogle");
const nav_class = document.querySelector(".nav_class");
const cross = document.querySelector(".nav_close");
const home = document.getElementById("home")

menu.addEventListener("click",()=>{
    nav_class.classList.add("show-menu")
})

cross.addEventListener("click",()=>{
    nav_class.classList.remove("show-menu")
})

const linkAction = ()=>{
    nav_class.classList.remove("show-menu")
}

const nav_link = document.querySelectorAll(".nav_link li")
nav_link.forEach((link)=>{
    link.addEventListener("click",()=>{
        linkAction();
    })
})


var typed = new Typed("#home",{
    strings : ["Mern Stack Developer^4000", "React Developer^2000", "Nodejs Developer^2000"],
    typeSpeed : 60 ,
    backSpeed : 60,
    smartBackspace: false,
    startDelay: 0,
    loop : true,
    cursorChar : "_"
});


function scroll_hedaer(){
    const header = document.getElementById("header");
    if(this.scrollY>=50){
        header.classList.add("scroll_header");
    }
    else{
        header.classList.remove("scroll_header");
    }
}

window.addEventListener("scroll",scroll_hedaer);

const sr = ScrollReveal({
    origin:'left',
    distance : '80px',
    duration : '800',
    delay : '200',
    reset:'false'
});

//home section
sr.reveal('.home__content',{origin:'left'});
sr.reveal('.home__data',{origin:'right',delay:450});

//about section 

sr.reveal('.about_content',{origin:'left'});
sr.reveal('.about_skills',{origin:'right',delay:460});

//projects

// Projects — each card one by one
sr.reveal('.projects__card', { origin: 'bottom', interval: 300 });

// Resume
sr.reveal('.resume__download', { origin: 'top' });
sr.reveal('.resume__column', { origin: 'bottom', interval: 300 });

// Contact
sr.reveal('.contact__card', { origin: 'left', interval: 200 });
sr.reveal('.contact__form', { origin: 'right', delay: 350 });

// Footer
sr.reveal('.footer', { origin: 'bottom' });