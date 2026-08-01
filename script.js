/*==================================================
            VEL0URA BOUTIQUE
            MAIN JAVASCRIPT
==================================================*/


/*=========================================
        STICKY NAVBAR
=========================================*/

const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.classList.add("scrolled");

    }

    else{

        navbar.classList.remove("scrolled");

    }

});


/*=========================================
        ACTIVE NAVIGATION
=========================================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});


/*=========================================
        SMOOTH SCROLL
=========================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/*=========================================
    CLOSE MOBILE MENU AFTER CLICK
=========================================*/

const navItems = document.querySelectorAll(".nav-link");

const navbarCollapse = document.querySelector(".navbar-collapse");

navItems.forEach(item=>{

    item.addEventListener("click",()=>{

        if(navbarCollapse.classList.contains("show")){

            bootstrap.Collapse.getInstance(navbarCollapse).hide();

        }

    });

});


/*=========================================
        SCROLL TO TOP BUTTON
=========================================*/

const scrollBtn = document.createElement("button");

scrollBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

scrollBtn.className = "scroll-top";

document.body.appendChild(scrollBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        scrollBtn.classList.add("show");

    }

    else{

        scrollBtn.classList.remove("show");

    }

});

scrollBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/*=========================================
        REVEAL ANIMATION
=========================================*/

const reveals = document.querySelectorAll(

".product-card,.category-card,.why-card,.testimonial-card,.gallery-card,.best-card,.contact-form,.contact-info"

);

function revealOnScroll(){

    const trigger = window.innerHeight - 100;

    reveals.forEach(card=>{

        const top = card.getBoundingClientRect().top;

        if(top < trigger){

            card.classList.add("fade-up");

        }

    });

}

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();


/*=========================================
        FOOTER YEAR
=========================================*/

const year = document.getElementById("year");

if(year){

    year.textContent = new Date().getFullYear();

}


/*=========================================
        CONTACT FORM (DEMO)
=========================================*/

const form = document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

    e.preventDefault();

    alert("Thank you! Your message has been received. This is a demo boutique website.");

    form.reset();

});

}