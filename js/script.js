// AOS Animation
AOS.init({
    duration: 1200,
    once: true
});

// Navbar background on scroll
window.addEventListener("scroll", function(){

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){
        navbar.style.background = "#081120";
    }else{
        navbar.style.background = "rgba(0,0,0,0.3)";
    }

});

// Console Message
console.log("Modern Business Website Loaded Successfully");
