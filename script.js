/*==================================================
                DOM ELEMENTS
==================================================*/

const header = document.querySelector("header");
const progressBar = document.querySelector(".progress");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section[id]");


/*==================================================
            SCROLL PROGRESS BAR
==================================================*/

function updateProgressBar() {

    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = `${progress}%`;

}


/*==================================================
                STICKY NAVBAR
==================================================*/

function updateNavbar() {

    if(window.scrollY > 40){

        header.classList.add("sticky");

    }

    else{

        header.classList.remove("sticky");

    }

}


/*==================================================
            ACTIVE NAVIGATION
==================================================*/

function updateActiveNav(){

    let currentSection = "";

    sections.forEach(section=>{

        const top = section.offsetTop - 120;

        const height = section.offsetHeight;

        if(window.scrollY >= top &&
           window.scrollY < top + height){

            currentSection = section.id;

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("current");

        if(link.getAttribute("href") === "#" + currentSection){

            link.classList.add("current");

        }

    });

}


/*==================================================
            SMOOTH SCROLL
==================================================*/

navLinks.forEach(link=>{

    link.addEventListener("click",e=>{

        e.preventDefault();

        const target = document.querySelector(
            link.getAttribute("href")
        );

        if(!target) return;

        target.scrollIntoView({

            behavior:"smooth"

        });

    });

});


/*==================================================
            MAIN SCROLL EVENT
==================================================*/

window.addEventListener("scroll",()=>{

    updateProgressBar();

    updateNavbar();

    updateActiveNav();

});


/*==================================================
                INITIALIZE
==================================================*/

updateProgressBar();

updateNavbar();

updateActiveNav();
/*==================================================
                FAQ ACCORDION
==================================================*/

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        const isActive = item.classList.contains("active");

        // Close all FAQs
        faqItems.forEach(faq => {
            faq.classList.remove("active");
        });

        // Open the clicked one if it wasn't already open
        if (!isActive) {
            item.classList.add("active");
        }

    });

});
/*==================================================
                BROWSER TILT
==================================================*/

const browser = document.querySelector(".browser");

if (browser) {

    browser.addEventListener("mousemove", (e) => {

        const rect = browser.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 12;
        const rotateX = ((0.5 - y / rect.height)) * 10;

        browser.style.transform = `
            perspective(1400px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-8px)
            scale(1.02)
        `;

    });

    browser.addEventListener("mouseleave", () => {

        browser.style.transform = `
            perspective(1400px)
            rotateX(3deg)
            rotateY(-8deg)
        `;

    });

}