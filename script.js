// ==========================
// CloudHost - script.js
// ==========================

// Dark Mode Toggle
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }
});

// ==========================
// Navbar Shadow on Scroll
// ==========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
        header.style.boxShadow = "0 4px 15px rgba(0,0,0,0.25)";
    } else {
        header.style.boxShadow = "0 3px 10px rgba(0,0,0,0.15)";
    }
});

// ==========================
// Smooth Scroll
// ==========================

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({
            behavior:"smooth"
        });

    });

});

// ==========================
// Contact Form
// ==========================

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = form.querySelector("input[type=text]").value;
    const email = form.querySelector("input[type=email]").value;

    if(name === "" || email === ""){

        alert("Please fill all required fields.");

        return;

    }

    alert("✅ Thank you! Your message has been submitted.");

    form.reset();

});

// ==========================
// Animated Counter
// ==========================

const counters = document.querySelectorAll(".card h2");

counters.forEach(counter => {

    const text = counter.innerText;

    if(text.includes("%")) return;

    const target = parseInt(text);

    if(isNaN(target)) return;

    let count = 0;

    const update = () => {

        count++;

        counter.innerText = count + "+";

        if(count < target){

            requestAnimationFrame(update);

        }

    };

    update();

});

// ==========================
// Scroll Reveal Animation
// ==========================

const revealElements = document.querySelectorAll(
".service,.feature,.card,.about-box div,details"
);

function reveal(){

    revealElements.forEach(el=>{

        const top = el.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            el.style.opacity="1";
            el.style.transform="translateY(0)";

        }

    });

}

revealElements.forEach(el=>{

    el.style.opacity="0";
    el.style.transform="translateY(40px)";
    el.style.transition="0.8s";

});

window.addEventListener("scroll",reveal);

reveal();

// ==========================
// Back To Top Button
// ==========================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.right = "20px";
topBtn.style.bottom = "20px";
topBtn.style.padding = "12px 16px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#0d6efd";
topBtn.style.color = "white";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.fontSize = "18px";
topBtn.style.boxShadow = "0 5px 15px rgba(0,0,0,.3)";
topBtn.style.zIndex = "999";

window.addEventListener("scroll",()=>{

    if(window.scrollY > 400){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// ==========================
// Welcome Message
// ==========================

window.onload = () => {

    console.log("CloudHost Website Loaded Successfully!");

};