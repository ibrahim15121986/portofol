/*=========================================
        PORTFOLIO WEBSITE
        Ibrahim Elnabawy
=========================================*/


/*=========================================
Typing Effect
=========================================*/

const words = [

    "Python",

    "JavaScript",

    "HTML5",

    "CSS3",

    "SQL",

    "Data Analysis"

];

let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing-text");

function typeEffect() {

    if (!typing) return;

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typing.textContent = currentWord.substring(0, letterIndex++);

        if (letterIndex > currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    } else {

        typing.textContent = currentWord.substring(0, letterIndex--);

        if (letterIndex < 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);

}

typeEffect();



/*=========================================
Mobile Menu
=========================================*/

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});



document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});



/*=========================================
Navbar Scroll
=========================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});



/*=========================================
Scroll Reveal
=========================================*/

const hiddenElements = document.querySelectorAll(

    ".card,.item,.about p,.section-title"

);

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{

threshold:0.2

}

);



hiddenElements.forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});



/*=========================================
Back To Top Button
=========================================*/

const topButton = document.createElement("button");

topButton.className = "top-btn";

topButton.innerHTML = "↑";

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topButton.style.display="block";

}

else{

topButton.style.display="none";

}

});

topButton.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};



/*=========================================
Scroll Progress
=========================================*/

const progress=document.createElement("div");

progress.className="progress";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

const totalHeight=

document.documentElement.scrollHeight-

document.documentElement.clientHeight;

const progressHeight=

(window.pageYOffset/totalHeight)*100;

progress.style.width=progressHeight+"%";

});



/*=========================================
WhatsApp Floating Button
=========================================*/

const whatsapp=document.createElement("a");

whatsapp.href="https://wa.me/201205534515";

whatsapp.target="_blank";

whatsapp.className="whatsapp";

whatsapp.innerHTML='<i class="fa-brands fa-whatsapp"></i>';

document.body.appendChild(whatsapp);



/*=========================================
Current Menu Highlight
=========================================*/

const sections=document.querySelectorAll("section");

const navItems=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});



/*=========================================
Console Message
=========================================*/

console.log(

"%cWelcome To Ibrahim Elnabawy Portfolio",

"color:gold;font-size:20px;font-weight:bold"

);

console.log(

"%cDeveloped Using HTML CSS JavaScript",

"color:white;font-size:14px"

);
