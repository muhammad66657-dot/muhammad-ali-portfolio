	// ================================
// MOBILE MENU
// ================================

function toggleMenu(){

    const nav = document.querySelector(".nav-links");

    nav.classList.toggle("show");

}



// ================================
// CLOSE MOBILE MENU AFTER CLICK
// ================================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link){

    link.addEventListener("click", function(){

        document.querySelector(".nav-links").classList.remove("show");

    });

});



// ================================
// SCROLL TO TOP BUTTON
// ================================

const topBtn = document.getElementById("topBtn");


window.addEventListener("scroll", function(){

    if(window.scrollY > 400){

        topBtn.style.display = "block";

    }
    else{

        topBtn.style.display = "none";

    }

});



function scrollToTop(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}



// ================================
// CONTACT FORM
// ================================

function sendMessage(event){

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you " + name + "! Your message has been received.");

}



// ================================
// ACTIVE NAVIGATION
// ================================

const sections = document.querySelectorAll("section");

const links = document.querySelectorAll(".nav-links a");


window.addEventListener("scroll", function(){

    let current = "";

    sections.forEach(function(section){

        const sectionTop = section.offsetTop - 150;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });


    links.forEach(function(link){

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});